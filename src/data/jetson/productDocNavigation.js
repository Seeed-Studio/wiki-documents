const RUGGED_J401_GETTING_STARTED = '/jetson/recomputer_rugged_j401/getting_started/';
const ROBOTICS_J601_GETTING_STARTED = '/jetson/recomputer_robotics_j601/getting_started/';
const MINI_J401_V2_GETTING_STARTED = '/jetson/recomputer_j401_mini_v2_getting_started/';

const text = (en, cn, ja, es, ptBr) => ({
  en,
  cn,
  ja,
  es,
  'pt-br': ptBr,
});

export const ruggedJ401DocNav = {
  ariaLabel: text(
    'reComputer Rugged J40 documentation',
    'reComputer Rugged J40 \u6587\u6863',
    'reComputer Rugged J40 \u30c9\u30ad\u30e5\u30e1\u30f3\u30c8',
    'Documentaci\u00f3n de reComputer Rugged J40',
    'Documenta\u00e7\u00e3o do reComputer Rugged J40',
  ),
  items: [
    {
      to: RUGGED_J401_GETTING_STARTED,
      label: text('Quick Start', '\u5feb\u901f\u5f00\u59cb', '\u30af\u30a4\u30c3\u30af\u30b9\u30bf\u30fc\u30c8', 'Inicio r\u00e1pido', 'In\u00edcio r\u00e1pido'),
      hint: text('Overview & flash', '\u6982\u89c8\u4e0e\u70e7\u5f55', '\u6982\u8981\u3068\u66f8\u304d\u8fbc\u307f', 'Resumen y flasheo', 'Vis\u00e3o geral e grava\u00e7\u00e3o'),
    },
    {
      to: '/jetson/recomputer_rugged_j401/hardware_and_interface_usage/',
      label: text('Hardware & I/O', '\u786c\u4ef6\u4e0e\u63a5\u53e3', '\u30cf\u30fc\u30c9\u30a6\u30a7\u30a2\u3068 I/O', 'Hardware e I/O', 'Hardware e I/O'),
      hint: text('M12 interfaces', 'M12 \u63a5\u53e3', 'M12 \u30a4\u30f3\u30bf\u30fc\u30d5\u30a7\u30fc\u30b9', 'Interfaces M12', 'Interfaces M12'),
    },
  ],
  application: {
    to: `${RUGGED_J401_GETTING_STARTED}#applications`,
    label: text('Application', '\u5e94\u7528', '\u30a2\u30d7\u30ea\u30b1\u30fc\u30b7\u30e7\u30f3', 'Aplicaci\u00f3n', 'Aplica\u00e7\u00e3o'),
    hint: text('Use cases & benchmarks', '\u6848\u4f8b\u4e0e\u57fa\u51c6', '\u4e8b\u4f8b\u3068\u30d9\u30f3\u30c1\u30de\u30fc\u30af', 'Casos y benchmarks', 'Casos e benchmarks'),
    activePaths: ['/jetson/recomputer_rugged_j401/industrial_vision/'],
  },
};

export const roboticsJ601DocNav = {
  ariaLabel: text(
    'reComputer Robotics J601 documentation',
    'reComputer Robotics J601 \u6587\u6863',
    'reComputer Robotics J601 \u30c9\u30ad\u30e5\u30e1\u30f3\u30c8',
    'Documentaci\u00f3n de reComputer Robotics J601',
    'Documenta\u00e7\u00e3o do reComputer Robotics J601',
  ),
  items: [
    {
      to: ROBOTICS_J601_GETTING_STARTED,
      label: text('Quick Start', '\u5feb\u901f\u5f00\u59cb', '\u30af\u30a4\u30c3\u30af\u30b9\u30bf\u30fc\u30c8', 'Inicio r\u00e1pido', 'In\u00edcio r\u00e1pido'),
      hint: text('Overview & flash', '\u6982\u89c8\u4e0e\u70e7\u5f55', '\u6982\u8981\u3068\u66f8\u304d\u8fbc\u307f', 'Resumen y flasheo', 'Vis\u00e3o geral e grava\u00e7\u00e3o'),
    },
    {
      to: '/jetson/recomputer_robotics_j601/hardware_and_interface_usage/',
      label: text('Hardware & I/O', '\u786c\u4ef6\u4e0e\u63a5\u53e3', '\u30cf\u30fc\u30c9\u30a6\u30a7\u30a2\u3068 I/O', 'Hardware e I/O', 'Hardware e I/O'),
      hint: text('Interfaces & expansion', '\u63a5\u53e3\u4e0e\u6269\u5c55', '\u30a4\u30f3\u30bf\u30fc\u30d5\u30a7\u30fc\u30b9\u3068\u62e1\u5f35', 'Interfaces y expansi\u00f3n', 'Interfaces e expans\u00e3o'),
    },
  ],
  application: {
    to: `${ROBOTICS_J601_GETTING_STARTED}#applications`,
    label: text('Application', '\u5e94\u7528', '\u30a2\u30d7\u30ea\u30b1\u30fc\u30b7\u30e7\u30f3', 'Aplicaci\u00f3n', 'Aplica\u00e7\u00e3o'),
    hint: text(
      'Perception & sensor fusion',
      '\u611f\u77e5\u4e0e\u4f20\u611f\u5668\u878d\u5408',
      '\u8a8d\u8b58\u3068\u30bb\u30f3\u30b5\u30fc\u30d5\u30e5\u30fc\u30b8\u30e7\u30f3',
      'Percepci\u00f3n y fusi\u00f3n de sensores',
      'Percep\u00e7\u00e3o e fus\u00e3o de sensores',
    ),
  },
};

export const miniJ40V2DocNav = {
  ariaLabel: text(
    'reComputer Mini V2 documentation',
    'reComputer Mini V2 \u6587\u6863',
    'reComputer Mini V2 \u30c9\u30ad\u30e5\u30e1\u30f3\u30c8',
    'Documentaci\u00f3n de reComputer Mini V2',
    'Documenta\u00e7\u00e3o do reComputer Mini V2',
  ),
  items: [
    {
      to: MINI_J401_V2_GETTING_STARTED,
      label: text('Quick Start', '\u5feb\u901f\u5f00\u59cb', '\u30af\u30a4\u30c3\u30af\u30b9\u30bf\u30fc\u30c8', 'Inicio r\u00e1pido', 'In\u00edcio r\u00e1pido'),
      hint: text('Overview & flash', '\u6982\u89c8\u4e0e\u70e7\u5f55', '\u6982\u8981\u3068\u66f8\u304d\u8fbc\u307f', 'Resumen y flasheo', 'Vis\u00e3o geral e grava\u00e7\u00e3o'),
    },
    {
      to: '/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/',
      label: text('Hardware & I/O', '\u786c\u4ef6\u4e0e\u63a5\u53e3', '\u30cf\u30fc\u30c9\u30a6\u30a7\u30a2\u3068 I/O', 'Hardware e I/O', 'Hardware e I/O'),
      hint: text('Interfaces & expansion', '\u63a5\u53e3\u4e0e\u6269\u5c55', '\u30a4\u30f3\u30bf\u30fc\u30d5\u30a7\u30fc\u30b9\u3068\u62e1\u5f35', 'Interfaces y expansi\u00f3n', 'Interfaces e expans\u00e3o'),
    },
  ],
  application: {
    to: '/jetson/recomputer_j401_mini_v2_applications/',
    label: text('Application', '\u5e94\u7528', '\u30a2\u30d7\u30ea\u30b1\u30fc\u30b7\u30e7\u30f3', 'Aplicaci\u00f3n', 'Aplica\u00e7\u00e3o'),
    hint: text('Use cases & demos', '\u6848\u4f8b\u4e0e\u6f14\u793a', '\u4e8b\u4f8b\u3068\u30c7\u30e2', 'Casos y demos', 'Casos e demos'),
  },
};

const RECOMPUTER_J601_GETTING_STARTED = '/jetson/recomputer_j601/getting_started/';
const RECOMPUTER_J601_APPLICATION = '/jetson/recomputer_j601/application/';

export const recomputerJ601DocNav = {
  ariaLabel: 'reComputer J601 complete-system documentation',
  items: [
    {
      to: RECOMPUTER_J601_GETTING_STARTED,
      label: 'Quick Start',
      hint: 'Overview & flash',
    },
    {
      to: '/jetson/recomputer_j601/hardware_and_interface_usage/',
      label: 'Hardware & I/O',
      hint: 'Interfaces & expansion',
    },
  ],
  application: {
    to: `${RECOMPUTER_J601_GETTING_STARTED}#applications`,
    label: 'Application',
    hint: 'Robotics & Physical AI',
    activePaths: [RECOMPUTER_J601_APPLICATION],
  },
};
