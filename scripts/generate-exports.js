// Script to generate package.json exports configuration
const components = [
  'accordion', 'alert', 'alert-dialog', 'badge', 'breadcrumb', 'button', 
  'button-group', 'calendar', 'card', 'carousel', 'chart', 'checkbox', 
  'combobox', 'command', 'context-menu', 'date-picker', 'dialog', 'direction',
  'drawer', 'dropdown-menu', 'empty', 'field', 'hover-card', 'icon', 'input',
  'input-group', 'input-otp', 'item', 'label', 'lightbox', 'menubar',
  'navigation-menu', 'pagination', 'popover', 'progress', 'radio-group',
  'scroll-area', 'select', 'separator', 'sheet', 'sidebar', 'skeleton',
  'slider', 'sonner', 'spinner', 'switch', 'table', 'tabs', 'textarea',
  'toggle', 'toggle-group', 'tooltip'
];

const exports = {
  ".": {
    "import": {
      "types": "./dist/index.d.ts",
      "default": "./dist/index.js"
    }
  }
};

components.forEach(comp => {
  exports[`./${comp}`] = {
    "import": {
      "types": `./dist/components/${comp}/index.d.ts`,
      "default": `./dist/components/${comp}/index.js`
    }
  };
});

exports["./theme"] = {
  "import": {
    "types": "./dist/theme/index.d.ts",
    "default": "./dist/theme/index.js"
  }
};

exports["./utils"] = {
  "import": {
    "types": "./dist/utils/index.d.ts",
    "default": "./dist/utils/index.js"
  }
};

exports["./hooks/use-mobile"] = {
  "import": {
    "types": "./dist/hooks/use-mobile.d.ts",
    "default": "./dist/hooks/use-mobile.js"
  }
};

exports["./styles.css"] = "./dist/styles.css";

console.log(JSON.stringify(exports, null, 2));
