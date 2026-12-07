const MOCK_LABEL = '**Mock API.** This answer is simulated in the browser and is not from the Seeed search service.';

const QA_TEXT = `${MOCK_LABEL}

## Getting started with XIAO ESP32S3

The XIAO ESP32S3 is a small development board used in Seeed Studio documentation for Wi-Fi, BLE, and embedded demos.

- Install the Arduino IDE or PlatformIO.
- Select the **XIAO_ESP32S3** board package.
- Open the getting started guide before wiring Grove modules.

1. Connect the board with a USB-C data cable.
2. Confirm that a serial port appears.
3. Upload a blink sketch and check the onboard LED.

The sample documentation link is https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/

Mock API does not summarize a live knowledge base. The source cards below are structured test data.`;

const CODE_TEXT = `${MOCK_LABEL}

## Code and table sample

Use \`digitalWrite(D0, HIGH)\` for a basic pin test, then read a Grove sensor with the snippet below.

| Pin | Function | Notes |
| --- | --- | --- |
| D0 | GPIO | Digital output for the blink sample |
| D1 | GPIO | Second digital channel |
| A0 | ADC | Analog input for a Grove sensor |

\`\`\`cpp
void setup() {
  pinMode(D0, OUTPUT);
}

void loop() {
  digitalWrite(D0, HIGH);
  delay(500);
  digitalWrite(D0, LOW);
  delay(500);
}
\`\`\`

\`\`\`python
# Mock API sample. This code is not a live assistant response.
def read_sensor(pin):
    print("Mock API: reading Grove sensor on pin", pin)
    return {"pin": pin, "value": 512, "unit": "raw"}

print(read_sensor(0))
LONG_LINE = "MOCK_API_LONG_CODE_LINE | sensor=grove-temperature | board=xiao-esp32s3 | note=this-line-is-intentionally-long-so-the-code-block-must-scroll-horizontally-inside-the-chat-panel"
\`\`\`

Sample link: https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/`;

const LONG_PARAGRAPHS = [
  'This long Mock API answer is only for checking scroll behavior, window height, and the maximize control.',
  'Start by identifying the board printed on the silkscreen. XIAO boards share a small footprint, but the radio, flash size, and pin map differ between ESP32C3, ESP32S3, and nRF52840 variants.',
  'Keep the USB cable connected to a data port. A charge-only cable can power the LED rail without exposing a serial port, which makes the upload step look like a driver failure.',
  'Install the board package that matches the silkscreen before opening a sensor example. Mixing a C3 package with an S3 board produces upload errors that are unrelated to the Grove module.',
  'When a Grove cable is attached, confirm the signal color and the voltage printed on the module. A 5V module on a 3.3V XIAO pin can fail silently or stress the regulator.',
  'Use one change at a time. First upload a blink sketch, then add serial logging, and only then attach the sensor. This makes it obvious which step introduced a new error.',
  'If the serial monitor stays blank, match the baud rate in the sketch and the monitor. A mismatched baud rate looks like a dead board even when the sketch is running.',
  'For I2C sensors, check SDA and SCL against the board pinout rather than the silk labels on an older shield. The wiki page for the exact board is the source of the pin map.',
  'Large code blocks and long URLs in this answer should stay inside the chat transcript. The page behind the chat panel should not grow a horizontal scrollbar.',
  'Scroll upward while the answer is arriving and the transcript should not trap the viewport. Returning to the bottom is a separate action from reading an earlier paragraph.',
  'Maximize the panel when the table or code sample feels cramped, then restore it. The same transcript should remain visible because this is still the same test conversation.',
  'The final reminder is the same as the first line: this entire article is Mock API text used to exercise layout, not a retrieved wiki passage.',
];

const LONG_TEXT = `${MOCK_LABEL}

## Long-form layout test

${LONG_PARAGRAPHS.map((paragraph, index) => `### Check ${index + 1}\n\n${paragraph}`).join('\n\n')}

Sample link: https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/`;

const STREAM_TEXT = `${MOCK_LABEL}

This slow Mock API stream exists so the stop control can be tested. The text keeps arriving in small pieces for several seconds. Press stop while it is still arriving. The part that already appeared should stay on screen, the rest should not continue, and the input should accept another question. This is simulated locally. It is not a live model generating tokens, and it is not the Seeed search service.`;

const DISCONNECT_TEXT = `${MOCK_LABEL} Partial answer before the simulated disconnect.`;

const XIAO_SOURCES = [
  {
    title: 'Getting Started with XIAO ESP32S3',
    url: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/',
  },
  {
    title: 'Seeed Studio Wiki',
    url: 'https://wiki.seeedstudio.com/',
  },
];

export const MOCK_SCENARIOS = {
  qa: {
    text: QA_TEXT,
    sources: XIAO_SOURCES,
    delayMs: 16,
    chunkSize: 48,
  },
  code: {
    text: CODE_TEXT,
    sources: XIAO_SOURCES,
    delayMs: 16,
    chunkSize: 48,
  },
  long: {
    text: LONG_TEXT,
    sources: XIAO_SOURCES,
    delayMs: 8,
    chunkSize: 80,
  },
  stream: {
    text: STREAM_TEXT,
    sources: XIAO_SOURCES,
    delayMs: 60,
    chunkSize: 12,
  },
  'error-request': {
    immediateError: {
      message: 'Mock API: the request failed before a response was returned.',
      status: 500,
      code: 'mock_request_failed',
    },
  },
  'error-unavailable': {
    immediateError: {
      message: 'Mock API: the service is temporarily unavailable.',
      status: 503,
      code: 'mock_unavailable',
    },
  },
  'error-disconnect': {
    text: DISCONNECT_TEXT,
    delayMs: 40,
    chunkSize: 24,
    disconnectAfterChunks: 2,
    disconnectError: {
      message: 'Mock API: the stream disconnected before the answer finished.',
      status: 502,
      code: 'mock_disconnect',
    },
  },
  agent: {
    text: `${MOCK_LABEL}

This simulated agent checked the XIAO ESP32S3 getting started guide. The board includes Wi-Fi and BLE. The steps above are Mock API progress, not a live agent run.

https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/`,
    sources: XIAO_SOURCES,
    paceMs: 450,
  },
};

export const RENDER_FIXTURE_SOURCES = [
  {
    title: 'Getting Started with Seeed Studio XIAO ESP32C3',
    url: 'https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/',
  },
  {
    title: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/this/path/is/intentionally/long/so/the/source/card/must/truncate/it/',
    url: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/this/path/is/intentionally/long/so/the/source/card/must/truncate/it/',
  },
];

export const RENDER_FIXTURE_TEXT = `${MOCK_LABEL} This fixture checks code, images, citations, and tables. It is not a live answer.

Blink the XIAO ESP32C3 LED [E2](<https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/>)[E6](https://wiki.seeedstudio.com/XIAO_ESP32C3_Pin_Multiplexing/).

See the [getting started guide](https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/).

| Board | Clock | Source |
| --- | --- | --- |
| ESP32-C3 | 160 MHz | [E2](<https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/>) |
| ESP32-S3 | 240 MHz | [E5](https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/) |

Inline pin: \`digitalWrite(D10, HIGH)\`.

\`\`\`arduino
void setup() {
  pinMode(D10, OUTPUT);
}

void loop() {
  digitalWrite(D10, HIGH);
  delay(1000);
  digitalWrite(D10, LOW);
  delay(1000);
}
\`\`\`

\`\`\`python
def read_sensor(pin):
    print("mock sensor", pin)
    return {"pin": pin, "value": 1}

print(read_sensor(0))
\`\`\`

\`\`\`bash
echo "mock blink check"
\`\`\`

\`\`\`json
{"board":"XIAO ESP32C3","led":"D10"}
\`\`\`

\`\`\`javascript
const board = "XIAO ESP32C3";
console.log(board);
\`\`\`

\`\`\`
plain block without a language
\`\`\`

\`\`\`rust
fn main() {
    println!("unsupported language");
}
\`\`\`

![Product pinout](https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png)

![Missing pinout](https://files.seeedstudio.com/wiki/example/pinout-missing-wiki-ai-poc.png)

![Blocked image](https://evil.example/pixel.png)

![Script image](javascript:alert(1))
`;

export function isRenderFixtureQuestion(text) {
  const value = String(text || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
  return value.includes('render fixture') || value.includes('代码渲染');
}

export function getMockScenario(scenarioId) {
  return MOCK_SCENARIOS[scenarioId];
}
