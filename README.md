# QR Code Generator

[![GitHub license](https://img.shields.io/github/license/Liquid-JS/qrcode-generator.svg)](https://github.com/Liquid-JS/qrcode-generator/blob/master/LICENSE)
[![npm](https://img.shields.io/npm/dm/@liquid-js/qrcode-generator.svg)](https://www.npmjs.com/package/@liquid-js/qrcode-generator)
[![scope](https://img.shields.io/npm/v/@liquid-js/qrcode-generator.svg)](https://www.npmjs.com/package/@liquid-js/qrcode-generator)

Dependency-free QR code encoder for the browser and Node.js: SVG, image, canvas, HTML table and terminal output, Unicode and kanji.

**[Docs](https://qrky.to/docs/qr-generator/quickstart/)** · **[API reference](https://liquid-js.github.io/qrcode-generator/)** · **[Generator](https://qrky.to/generator/link/)**

-   **No dependencies**, in TypeScript, as ES modules for the browser and Node.js.
-   **Output**: an `<img>` tag, SVG, an HTML table, a 2D canvas, or text for the terminal.
-   **Data**: numeric, alphanumeric, byte and kanji modes, with encoders for UTF-8 text and Shift JIS.
-   **Your own drawing**: `QRCodeMinimal` works out the modules for you to draw any way you like.

For styled codes, with dot shapes, colours, logos and borders, see [QR Code Styling](https://qrky.to/docs/qr-styling/quickstart/), or design one in the [QRky generator](https://qrky.to/generator/link/).

## Installation

    npm install @liquid-js/qrcode-generator

<a href="https://qrky.to/"><img src="https://raw.githubusercontent.com/Liquid-JS/qrcode-generator/master/.github/assets/banner.png" width="100%" alt="Need a styled QR code? Shapes, colours, logos, borders and image masks in the free QRky generator at qrky.to, built on this encoder" /></a>

## Usage

### Browser

```HTML
<!doctype html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <title>QR Code Generator</title>
</head>

<body>
    <div id="placeHolder"></div>
    <script type="module">
        import { QRCode } from 'https://unpkg.com/@liquid-js/qrcode-generator/lib/qr-code.js'

        const typeNumber = 0 // the smallest size that fits the data
        const errorCorrectionLevel = 'M'
        const qr = new QRCode(typeNumber, errorCorrectionLevel)
        qr.addData('Hi!')
        qr.make()
        document.getElementById('placeHolder').innerHTML = qr.createImgTag()
    </script>
</body>

</html>
```

### Node

```js
import { QRCode } from '@liquid-js/qrcode-generator'

const typeNumber = 0 // the smallest size that fits the data
const errorCorrectionLevel = 'M'
const qr = new QRCode(typeNumber, errorCorrectionLevel)
qr.addData('Hi!')
qr.make()

console.log(qr.createASCII())
```

## License

[MIT License](https://github.com/Liquid-JS/qrcode-generator/blob/master/LICENSE)

* * *

This implementation is based on JIS X 0510:1999.

The word 'QR Code' is registered trademark of DENSO WAVE INCORPORATED
<br/><http://www.denso-wave.com/qrcode/faqpatent-e.html>
