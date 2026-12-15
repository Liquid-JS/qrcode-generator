# QR Code Generator

[![GitHub license](https://img.shields.io/github/license/Liquid-JS/qrcode-generator.svg)](https://github.com/Liquid-JS/qrcode-generator/blob/master/LICENSE)
[![npm](https://img.shields.io/npm/dm/@liquid-js/qrcode-generator.svg)](https://www.npmjs.com/package/@liquid-js/qrcode-generator)
[![scope](https://img.shields.io/npm/v/@liquid-js/qrcode-generator.svg)](https://www.npmjs.com/package/@liquid-js/qrcode-generator)

JavaScript library for generating QR codes in the browser and Node.js, with no dependencies.
For styled codes, see [QR Code Styling](https://qrky.to/docs/qr-styling/quickstart/).

## Installation

    npm install @liquid-js/qrcode-generator

## Documentation

- [QR Code Generator docs](https://qrky.to/docs/qr-generator/quickstart/): rendering, Unicode and kanji, custom drawing
- [API reference](https://liquid-js.github.io/qrcode-generator/): every class and method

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

        const typeNumber = 4
        const errorCorrectionLevel = 'L'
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

const typeNumber = 4
const errorCorrectionLevel = 'L'
const qr = new QRCode(typeNumber, errorCorrectionLevel)
qr.addData('Hi!')
qr.make()

console.log(qr.createASCII())
```

`addData` encodes text as bytes by default. Pass `0` as the type number to pick the smallest code that fits the data, and render to a data URL with `toDataURL`:

```js
import { QRCode } from '@liquid-js/qrcode-generator'

const qr = new QRCode(0, 'M')
qr.addData('Hi!')
qr.make()

const dataUrl = qr.toDataURL()
console.log(`<img src="${dataUrl}" />`)
```

`toDataURL` returns the code as a GIF image in a base64 `data:` URL. The default byte encoding keeps only the low 8 bits of each character, so text above U+00FF is corrupted; register `stringToBytes_UTF8` as `UTF8` and pass `'unicode'` as the mode for that text.

## License

[MIT License](https://github.com/Liquid-JS/qrcode-generator/blob/master/LICENSE)

* * *

This implementation is based on JIS X 0510:1999.

The word 'QR Code' is registered trademark of DENSO WAVE INCORPORATED
<br/><http://www.denso-wave.com/qrcode/faqpatent-e.html>
