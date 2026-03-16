<template>
  <div class="nav-controls-shell">
    <Zoom />
  </div>
</template>
package.json
 
{
  "name": "openclaw-gov-slidev-demo",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "node ./node_modules/@slidev/cli/bin/slidev.mjs --open false",
    "build": "node ./node_modules/@slidev/cli/bin/slidev.mjs build",
    "export": "node ./node_modules/@slidev/cli/bin/slidev.mjs export"
  },
  "dependencies": {
    "@slidev/cli": "^52.14.1",
    "@slidev/theme-seriph": "^0.25.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "slidev-addon-react": "^1.1.3",
    "slidev-component-zoom": "^1.1.0"
  }
}
