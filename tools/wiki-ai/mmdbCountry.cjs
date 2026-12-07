'use strict';

const fs = require('fs');

// Local MaxMind DB country reader. It never opens a network connection.
// Missing, unreadable, oversized, or undecodable databases yield no country.

const MARKER = Buffer.from([0xab, 0xcd, 0xef, 0x4d, 0x61, 0x78, 0x4d, 0x69, 0x6e, 0x64, 0x2e, 0x63, 0x6f, 0x6d]);
const MAX_DATABASE_BYTES = 32 * 1024 * 1024;
const MAX_METADATA_BYTES = 128 * 1024;
const MAX_DEPTH = 12;
const MAX_VALUES = 4096;
const MAX_MAP_ENTRIES = 128;
const MAX_STRING_BYTES = 4096;

let cache = {path: '', mtimeMs: 0, size: -1, reader: null};

function lookupCountry(filePath, ip) {
  if (typeof filePath !== 'string' || !filePath || typeof ip !== 'string' || !ip) {
    return '';
  }
  try {
    const reader = openCountryDatabase(filePath);
    if (!reader) {
      return '';
    }
    return reader.lookup(ip);
  } catch {
    return '';
  }
}

function databaseInfo(filePath) {
  try {
    const reader = openCountryDatabase(filePath);
    return reader ? reader.info : null;
  } catch {
    return null;
  }
}

function openCountryDatabase(filePath) {
  let stat;
  try {
    stat = fs.statSync(filePath);
  } catch {
    return null;
  }
  if (!stat.isFile() || stat.size <= 0 || stat.size > MAX_DATABASE_BYTES) {
    return null;
  }
  if (cache.path === filePath && cache.mtimeMs === stat.mtimeMs && cache.size === stat.size) {
    return cache.reader;
  }
  try {
    const buf = fs.readFileSync(filePath);
    if (buf.length !== stat.size) {
      throw new Error('size');
    }
    const reader = parseCountryDatabase(buf);
    cache = {path: filePath, mtimeMs: stat.mtimeMs, size: stat.size, reader};
    return reader;
  } catch {
    cache = {path: filePath, mtimeMs: stat.mtimeMs, size: stat.size, reader: null};
    return null;
  }
}

function parseCountryDatabase(buf) {
  const tailStart = Math.max(0, buf.length - MAX_METADATA_BYTES);
  const relative = buf.subarray(tailStart).lastIndexOf(MARKER);
  if (relative < 0) {
    throw new Error('marker');
  }
  const markerIndex = tailStart + relative;
  const metadataStart = markerIndex + MARKER.length;
  const budget = {count: 0};
  const metadata = decode(buf, metadataStart, metadataStart, buf.length, 0, budget).value;
  if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) {
    throw new Error('metadata');
  }
  const major = metadata.binary_format_major_version;
  const ipVersion = metadata.ip_version;
  const recordSize = metadata.record_size;
  const nodeCount = metadata.node_count;
  if (major !== 2 || (ipVersion !== 4 && ipVersion !== 6)) {
    throw new Error('version');
  }
  if (recordSize !== 24 && recordSize !== 28 && recordSize !== 32) {
    throw new Error('record');
  }
  if (!Number.isInteger(nodeCount) || nodeCount <= 0) {
    throw new Error('nodes');
  }
  const nodeByteSize = recordSize / 4;
  const treeBytes = nodeCount * nodeByteSize;
  if (!Number.isSafeInteger(treeBytes) || treeBytes + 16 > markerIndex) {
    throw new Error('tree');
  }
  const dataStart = treeBytes + 16;
  const info = {
    ipVersion,
    recordSize,
    nodeCount,
    databaseType: typeof metadata.database_type === 'string' ? metadata.database_type : '',
    major,
    minor: metadata.binary_format_minor_version,
  };
  return {
    info,
    lookup(ip) {
      const bytes = ipToBytes(ip);
      if (!bytes) {
        return '';
      }
      const offset = findDataOffset(buf, bytes, {ipVersion, recordSize, nodeCount, nodeByteSize, treeBytes, dataStart, markerIndex});
      if (offset == null) {
        return '';
      }
      const walk = {count: 0};
      const iso = readRecordIso(buf, offset, dataStart, markerIndex, 0, walk);
      return normalizeIso(iso);
    },
  };
}

function findDataOffset(buf, bytes, tree) {
  if (tree.ipVersion === 4 && bytes.length !== 4) {
    return null;
  }
  if (tree.ipVersion === 6 && bytes.length !== 4 && bytes.length !== 16) {
    return null;
  }
  const bits = [];
  if (tree.ipVersion === 6 && bytes.length === 4) {
    for (let i = 0; i < 96; i += 1) {
      bits.push(0);
    }
  }
  for (const byte of bytes) {
    for (let shift = 7; shift >= 0; shift -= 1) {
      bits.push((byte >> shift) & 1);
    }
  }
  let record = 0;
  for (let i = 0; i < bits.length && record < tree.nodeCount; i += 1) {
    record = readNode(buf, record, bits[i], tree);
  }
  if (!Number.isInteger(record) || record <= tree.nodeCount) {
    return null;
  }
  const offset = tree.treeBytes + (record - tree.nodeCount);
  if (offset < tree.dataStart || offset >= tree.markerIndex) {
    return null;
  }
  return offset;
}

function readNode(buf, node, bit, tree) {
  const offset = node * tree.nodeByteSize;
  if (node < 0 || offset < 0 || offset + tree.nodeByteSize > tree.treeBytes) {
    throw new Error('node');
  }
  if (tree.recordSize === 24) {
    const start = offset + bit * 3;
    return (buf[start] << 16) | (buf[start + 1] << 8) | buf[start + 2];
  }
  if (tree.recordSize === 28) {
    if (bit === 0) {
      const high = buf[offset + 3] >> 4;
      return (high << 24) | (buf[offset] << 16) | (buf[offset + 1] << 8) | buf[offset + 2];
    }
    const high = buf[offset + 3] & 0x0f;
    return (high << 24) | (buf[offset + 4] << 16) | (buf[offset + 5] << 8) | buf[offset + 6];
  }
  return buf.readUInt32BE(offset + bit * 4);
}

function readRecordIso(buf, offset, base, limit, depth, budget) {
  const header = readHeader(buf, offset, limit);
  if (header.pointer != null) {
    if (depth >= MAX_DEPTH) {
      throw new Error('depth');
    }
    return readRecordIso(buf, base + header.pointer, base, limit, depth + 1, budget);
  }
  if (header.type !== 7) {
    return '';
  }
  let cursor = header.cursor;
  let iso = '';
  for (let i = 0; i < header.size; i += 1) {
    const key = readInlineString(buf, cursor, base, limit, budget, depth);
    if (key.text === 'country') {
      const found = readCountryIso(buf, key.end, base, limit, depth + 1, budget);
      iso = found.iso;
      cursor = found.end;
    } else {
      cursor = skipValue(buf, key.end, limit, depth + 1, budget);
    }
  }
  return iso;
}

function readCountryIso(buf, offset, base, limit, depth, budget) {
  const header = readHeader(buf, offset, limit);
  if (header.pointer != null) {
    if (depth >= MAX_DEPTH) {
      throw new Error('depth');
    }
    const followed = readCountryIso(buf, base + header.pointer, base, limit, depth + 1, budget);
    return {iso: followed.iso, end: header.end};
  }
  if (header.type !== 7) {
    return {iso: '', end: header.end};
  }
  let cursor = header.cursor;
  let iso = '';
  for (let i = 0; i < header.size; i += 1) {
    const key = readInlineString(buf, cursor, base, limit, budget, depth);
    if (key.text === 'iso_code') {
      const code = readMaybeString(buf, key.end, base, limit, depth + 1, budget);
      iso = code.text;
      cursor = code.end;
    } else {
      cursor = skipValue(buf, key.end, limit, depth + 1, budget);
    }
  }
  return {iso, end: cursor};
}

function readMaybeString(buf, offset, base, limit, depth, budget) {
  const header = readHeader(buf, offset, limit);
  if (header.pointer != null) {
    if (depth >= MAX_DEPTH) {
      throw new Error('depth');
    }
    const followed = readMaybeString(buf, base + header.pointer, base, limit, depth + 1, budget);
    return {text: followed.text, end: header.end};
  }
  if (header.type !== 2) {
    return {text: '', end: skipFromHeader(buf, header, limit, depth, budget)};
  }
  return {text: readSizedString(buf, header, budget, limit), end: header.cursor + header.size};
}

function readInlineString(buf, offset, base, limit, budget, depth) {
  const header = readHeader(buf, offset, limit);
  if (header.pointer != null) {
    if (depth >= MAX_DEPTH) {
      throw new Error('depth');
    }
    const followed = readInlineString(buf, base + header.pointer, base, limit, budget, depth + 1);
    return {text: followed.text, end: header.end};
  }
  if (header.type !== 2) {
    throw new Error('key');
  }
  return {text: readSizedString(buf, header, budget, limit), end: header.cursor + header.size};
}

function readSizedString(buf, header, budget, limit) {
  charge(budget, 1 + header.size);
  if (header.size > MAX_STRING_BYTES || header.cursor + header.size > limit) {
    throw new Error('string');
  }
  return buf.toString('utf8', header.cursor, header.cursor + header.size);
}

function skipValue(buf, offset, limit, depth, budget) {
  if (depth > MAX_DEPTH) {
    throw new Error('depth');
  }
  const header = readHeader(buf, offset, limit);
  if (header.pointer != null) {
    charge(budget, 1);
    return header.end;
  }
  return skipFromHeader(buf, header, limit, depth, budget);
}

function skipFromHeader(buf, header, limit, depth, budget) {
  charge(budget, 1);
  if (header.type === 7 || header.type === 11) {
    let cursor = header.cursor;
    const children = header.type === 7 ? header.size * 2 : header.size;
    if (children > MAX_VALUES) {
      throw new Error('map');
    }
    for (let i = 0; i < children; i += 1) {
      cursor = skipValue(buf, cursor, limit, depth + 1, budget);
    }
    return cursor;
  }
  if (header.type === 14 || header.type === 13) {
    return header.cursor;
  }
  if (header.cursor + header.size > limit) {
    throw new Error('skip');
  }
  return header.cursor + header.size;
}

function readHeader(buf, offset, limit) {
  if (offset < 0 || offset >= limit) {
    throw new Error('bounds');
  }
  const control = buf[offset];
  const typeBits = control >> 5;
  let size = control & 0x1f;
  let cursor = offset + 1;
  if (typeBits === 1) {
    const pointer = readPointer(buf, offset, limit);
    return {pointer: pointer.value, end: pointer.end, type: 1, size: 0, cursor: pointer.end};
  }
  let type = typeBits;
  if (type === 0) {
    if (cursor >= limit) {
      throw new Error('extended');
    }
    type = buf[cursor] + 7;
    cursor += 1;
  }
  if (size >= 29) {
    const extended = readExtendedSize(buf, size, cursor, limit);
    size = extended.size;
    cursor = extended.cursor;
  }
  if (type === 7 || type === 11) {
    if (size > MAX_MAP_ENTRIES) {
      throw new Error('map');
    }
  }
  if ((type === 14 || type === 13) && size > 1) {
    throw new Error('bool');
  }
  if (cursor > limit) {
    throw new Error('bounds');
  }
  return {type, size, cursor, end: cursor, pointer: null};
}

function readPointer(buf, offset, limit) {
  const control = buf[offset];
  const size = (control >> 3) & 0x3;
  const prefix = control & 0x7;
  if (size === 0) {
    if (offset + 2 > limit) {
      throw new Error('pointer');
    }
    return {value: (prefix << 8) | buf[offset + 1], end: offset + 2};
  }
  if (size === 1) {
    if (offset + 3 > limit) {
      throw new Error('pointer');
    }
    const value = ((prefix << 16) | (buf[offset + 1] << 8) | buf[offset + 2]) + 2048;
    return {value, end: offset + 3};
  }
  if (size === 2) {
    if (offset + 4 > limit) {
      throw new Error('pointer');
    }
    const value = ((prefix << 24) | (buf[offset + 1] << 16) | (buf[offset + 2] << 8) | buf[offset + 3]) + 526336;
    return {value, end: offset + 4};
  }
  if (offset + 5 > limit) {
    throw new Error('pointer');
  }
  return {value: buf.readUInt32BE(offset + 1), end: offset + 5};
}

function readExtendedSize(buf, flag, cursor, limit) {
  if (flag === 29) {
    if (cursor >= limit) {
      throw new Error('size');
    }
    return {size: 29 + buf[cursor], cursor: cursor + 1};
  }
  if (flag === 30) {
    if (cursor + 1 >= limit) {
      throw new Error('size');
    }
    return {size: 285 + (buf[cursor] << 8) + buf[cursor + 1], cursor: cursor + 2};
  }
  if (flag === 31) {
    if (cursor + 2 >= limit) {
      throw new Error('size');
    }
    return {size: 65821 + (buf[cursor] << 16) + (buf[cursor + 1] << 8) + buf[cursor + 2], cursor: cursor + 3};
  }
  throw new Error('size');
}

function decode(buf, offset, base, limit, depth, budget) {
  if (depth > MAX_DEPTH) {
    throw new Error('depth');
  }
  const header = readHeader(buf, offset, limit);
  if (header.pointer != null) {
    const target = base + header.pointer;
    if (target < base || target >= limit) {
      throw new Error('pointer');
    }
    if (buf[target] >> 5 === 1) {
      throw new Error('pointer');
    }
    const resolved = decode(buf, target, base, limit, depth + 1, budget);
    return {value: resolved.value, end: header.end};
  }
  charge(budget, 1);
  const type = header.type;
  const size = header.size;
  const cursor = header.cursor;
  if (type === 2 || type === 4) {
    if (size > MAX_STRING_BYTES || cursor + size > limit) {
      throw new Error('string');
    }
    const value = type === 2 ? buf.toString('utf8', cursor, cursor + size) : buf.subarray(cursor, cursor + size);
    return {value, end: cursor + size};
  }
  if (type === 5 || type === 6 || type === 9 || type === 10) {
    if (cursor + size > limit || size > 16) {
      throw new Error('uint');
    }
    return {value: readUint(buf, cursor, size), end: cursor + size};
  }
  if (type === 8) {
    if (cursor + size > limit || size > 4) {
      throw new Error('int');
    }
    return {value: readInt32(buf, cursor, size), end: cursor + size};
  }
  if (type === 3 || type === 15) {
    const width = type === 3 ? 8 : 4;
    if (size !== width || cursor + width > limit) {
      throw new Error('float');
    }
    const value = type === 3 ? buf.readDoubleBE(cursor) : buf.readFloatBE(cursor);
    return {value, end: cursor + width};
  }
  if (type === 14) {
    return {value: size === 1, end: cursor};
  }
  if (type === 7) {
    const value = Object.create(null);
    let next = cursor;
    for (let i = 0; i < size; i += 1) {
      const key = decode(buf, next, base, limit, depth + 1, budget);
      if (typeof key.value !== 'string' || Object.prototype.hasOwnProperty.call(value, key.value)) {
        throw new Error('key');
      }
      const child = decode(buf, key.end, base, limit, depth + 1, budget);
      value[key.value] = child.value;
      next = child.end;
    }
    return {value, end: next};
  }
  if (type === 11) {
    const value = [];
    let next = cursor;
    for (let i = 0; i < size; i += 1) {
      const child = decode(buf, next, base, limit, depth + 1, budget);
      value.push(child.value);
      next = child.end;
    }
    return {value, end: next};
  }
  throw new Error('type');
}

function readUint(buf, offset, size) {
  if (size === 0 || size > 8) {
    return 0;
  }
  let value = 0;
  for (let i = 0; i < size; i += 1) {
    value = value * 256 + buf[offset + i];
  }
  return Number.isSafeInteger(value) ? value : 0;
}

function readInt32(buf, offset, size) {
  if (size === 0) {
    return 0;
  }
  if (size < 4) {
    return readUint(buf, offset, size);
  }
  return buf.readInt32BE(offset);
}

function charge(budget, amount) {
  budget.count += amount;
  if (budget.count > MAX_VALUES) {
    throw new Error('budget');
  }
}

function normalizeIso(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const text = value.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(text) || text === 'ZZ') {
    return '';
  }
  return text;
}

function ipToBytes(value) {
  if (typeof value !== 'string') {
    return null;
  }
  const text = value.trim().toLowerCase();
  if (!text || text.includes('%') || text.includes('/') || text.includes(' ')) {
    return null;
  }
  if (text.startsWith('::ffff:')) {
    const mapped = ipv4Bytes(text.slice('::ffff:'.length));
    if (mapped) {
      return mapped;
    }
  }
  if (text.includes(':')) {
    const groups = ipv6Groups(text);
    if (!groups) {
      return null;
    }
    if (groups[0] === 0 && groups[1] === 0 && groups[2] === 0 && groups[3] === 0 && groups[4] === 0 && groups[5] === 0xffff) {
      return Buffer.from([(groups[6] >> 8) & 0xff, groups[6] & 0xff, (groups[7] >> 8) & 0xff, groups[7] & 0xff]);
    }
    const bytes = Buffer.alloc(16);
    for (let i = 0; i < 8; i += 1) {
      bytes.writeUInt16BE(groups[i], i * 2);
    }
    return bytes;
  }
  return ipv4Bytes(text);
}

function ipv4Bytes(text) {
  if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(text)) {
    return null;
  }
  const parts = text.split('.').map((part) => Number(part));
  if (parts.some((part) => part > 255)) {
    return null;
  }
  return Buffer.from(parts);
}

function ipv6Groups(text) {
  let body = text;
  if (body.includes('.')) {
    const splitAt = body.lastIndexOf(':');
    if (splitAt < 0) {
      return null;
    }
    const v4 = ipv4Bytes(body.slice(splitAt + 1));
    if (!v4) {
      return null;
    }
    const left = (v4[0] << 8) | v4[1];
    const right = (v4[2] << 8) | v4[3];
    body = `${body.slice(0, splitAt + 1)}${left.toString(16)}:${right.toString(16)}`;
  }
  const halves = body.split('::');
  if (halves.length > 2) {
    return null;
  }
  const parseSide = (side) => {
    if (side === '') {
      return [];
    }
    const groups = side.split(':');
    if (groups.some((group) => !/^[0-9a-f]{1,4}$/.test(group))) {
      return null;
    }
    return groups.map((group) => Number.parseInt(group, 16));
  };
  const left = parseSide(halves[0]);
  if (!left) {
    return null;
  }
  if (halves.length === 1) {
    return left.length === 8 ? left : null;
  }
  const right = parseSide(halves[1]);
  if (!right || left.length + right.length > 7) {
    return null;
  }
  const zeros = new Array(8 - left.length - right.length).fill(0);
  return [...left, ...zeros, ...right];
}

module.exports = {
  MAX_DATABASE_BYTES,
  lookupCountry,
  databaseInfo,
  openCountryDatabase,
};
