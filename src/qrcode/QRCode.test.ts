import { suite, test } from '@testdeck/mocha'
import { expect } from 'chai'
import { QRCode } from './QRCode.js'

@suite('QRCode')
export class QRCodeTest {
    @test
    general() {
        expect(QRCode).to.not.be.an('undefined', 'should exist')
        expect(QRCode).to.be.instanceOf(Function, 'should be a callable function')
    }

    @test('should generate correct GIF image tag')
    generateGif() {
        const sourceText = 'http://www.example.com/ążśźęćńół'
        const correctImgTag =
            '<img src="data:image/gif;base64,R0lGODdhSgBKAIAAAAAAAP///ywAAAAASgBKAAAC/4yPqcvtD6OctNqLs968+w+G4kiWZgKk6roa7ZEiccACco1TeE6r9997uXYsna0xmw0VLyXsyHBCpKijk9qEPh1UrrXYAy4Xu3FtLEmCr9pucP3NGofyN9peBZ7DE3W9Tqd15+fDlxZXiPVlltiGqDb3BpnHRzj4uNgnSHkjZCiZGbXpRVrlyQZINopE9Jc5CdtaeCj7asvIWEvimet4oqkYKDZiCSrMWtobmcW8esfki2exN4XY2cj7aZQtehxIGHwR+41dDg3tdogLCm7N+ZTOOom+irqZGk//DF/vqDiv7cEpTMW4CZxVYSC5gghpOTt46dg4PGxE5aNUkeItje3Drm3zh9DewIytPl7LuBCkHiImpbEjaAvlloTm+DVzJXNftZM89lAz5vLiOZs94YysqZNmtZ8/vQiFeJApmKUPu30qU6mhKola1V0t6g2ZxqcaAK4biraE2axW004LyeNs1loGHfIkGY3uVLV7Ge4rSayvu7WAHQIGGMvn4KqqdLGd2S5xKE2lit2dfIlswJVhU/5VSRmoyEbr9NbdKhqkq156l8GJCFQZ0aRWFcOWGtZ2aN2IN3LlvPv149Kg8UZqi5ElP+JvkyXH+ns4MFnR/+0F/vEw6YDQk//6Dj68+PHky5s/jz69+vULCgAAOw==" width="74" height="74"/>'

        const qr = new QRCode(0, 'M')
        // eslint-disable-next-line @typescript-eslint/no-deprecated
        qr.addData(unescape(encodeURI(sourceText)))
        qr.make()

        expect(qr.createImgTag()).to.equal(correctImgTag)
    }

    @test('should generate correct UTF8 text data')
    utf8Data() {
        const sourceText = 'http://www.example.com/ążśźęćńół'
        const correctTextData1 = [
            '█████████████████████████████████',
            '██ ▄▄▄▄▄ █ ▄█▀▄██ ▀▄ ▄██ ▄▄▄▄▄ ██',
            '██ █   █ █▀ █▀▄█▀▀█▄▄ ▄█ █   █ ██',
            '██ █▄▄▄█ ███ ▀ █▄▀▄▄▀ ▀█ █▄▄▄█ ██',
            '██▄▄▄▄▄▄▄█ ▀▄█▄▀▄▀ █▄▀▄█▄▄▄▄▄▄▄██',
            '██▄█  ▀▄▄▄█▄▄█▀█▀▀▄█▀▀▀█ ▀▀▄█▄ ██',
            '██▀▀▄▀▄█▄█  ▄▄█▄ ▄█  ███ ▀█▀▄▄▀██',
            '██ ▄▀█▄▀▄  ▄▀▄ █ ▄▀▀█▀██▀██▄▄▀▀██',
            '██  █▀ ▄▄▀▀ ▀█    █▀▄ ▀█▄▀▄▄▄ ▄██',
            '██▄██ ▄▄▄▄▄█   ▀▄▄ ▀▀▄▄▄█▄▄█▀ ███',
            '██▄█▄██▄▄▄ █ █▄▄▀█▀███▄▀▄▄█▄ ████',
            '███▄▄██▄▄▄ ▀▀▄█ █▀ █ ▄ ▄▄▄   ▀▀██',
            '██ ▄▄▄▄▄ █ █ ▀█▄█ ▀  ▄ █▄█ ▄█ ▀██',
            '██ █   █ █▀▄▄ ▄▀ ▀▄█ █  ▄▄   ▄ ██',
            '██ █▄▄▄█ █▄█▄▀█ ▀ ▀ ██  █ █▀▄▀▄██',
            '██▄▄▄▄▄▄▄█▄▄█▄█▄███▄▄▄▄████▄█▄███',
            '▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀'
        ].join('\n')

        const correctTextData2 = [
            ' ▄▄▄▄▄ █ ▄█▀▄██ ▀▄ ▄██ ▄▄▄▄▄ ',
            ' █   █ █▀ █▀▄█▀▀█▄▄ ▄█ █   █ ',
            ' █▄▄▄█ ███ ▀ █▄▀▄▄▀ ▀█ █▄▄▄█ ',
            '▄▄▄▄▄▄▄█ ▀▄█▄▀▄▀ █▄▀▄█▄▄▄▄▄▄▄',
            '▄█  ▀▄▄▄█▄▄█▀█▀▀▄█▀▀▀█ ▀▀▄█▄ ',
            '▀▀▄▀▄█▄█  ▄▄█▄ ▄█  ███ ▀█▀▄▄▀',
            ' ▄▀█▄▀▄  ▄▀▄ █ ▄▀▀█▀██▀██▄▄▀▀',
            '  █▀ ▄▄▀▀ ▀█    █▀▄ ▀█▄▀▄▄▄ ▄',
            '▄██ ▄▄▄▄▄█   ▀▄▄ ▀▀▄▄▄█▄▄█▀ █',
            '▄█▄██▄▄▄ █ █▄▄▀█▀███▄▀▄▄█▄ ██',
            '█▄▄██▄▄▄ ▀▀▄█ █▀ █ ▄ ▄▄▄   ▀▀',
            ' ▄▄▄▄▄ █ █ ▀█▄█ ▀  ▄ █▄█ ▄█ ▀',
            ' █   █ █▀▄▄ ▄▀ ▀▄█ █  ▄▄   ▄ ',
            ' █▄▄▄█ █▄█▄▀█ ▀ ▀ ██  █ █▀▄▀▄',
            '       ▀  ▀ ▀ ▀▀▀    ▀▀▀▀ ▀ ▀'
        ].join('\n')

        const correctTextData3 = [
            '██████████████████████████████████████████████████████████████████',
            '██████████████████████████████████████████████████████████████████',
            '████              ██    ████  ████  ██      ████              ████',
            '████  ██████████  ██  ████  ██████    ██  ██████  ██████████  ████',
            '████  ██      ██  ████  ████  ████████        ██  ██      ██  ████',
            '████  ██      ██  ██    ██  ████    ██████  ████  ██      ██  ████',
            '████  ██      ██  ██████  ██  ██  ██    ██  ████  ██      ██  ████',
            '████  ██████████  ██████      ████  ████      ██  ██████████  ████',
            '████              ██  ██  ██  ██  ██  ██  ██  ██              ████',
            '████████████████████    ██████  ██    ████  ██████████████████████',
            '████  ██    ██      ██    ██████████  ██████████  ████  ██    ████',
            '████████      ██████████████  ██    ████      ██      ██████  ████',
            '████████  ██  ██  ██        ██      ██    ██████  ██████    ██████',
            '████    ██  ████████    ████████  ████    ██████    ██  ████  ████',
            '████    ████  ██        ██    ██    ██████████████████    ████████',
            '████  ██  ████  ██    ██  ██  ██  ██    ██  ████  ████████    ████',
            '████    ████      ████  ████        ████    ████  ██          ████',
            '████    ██    ████        ██        ██  ██    ████  ██████  ██████',
            '████  ████            ██      ██      ████      ██    ████  ██████',
            '██████████  ████████████        ████      ██████████████    ██████',
            '████  ██  ████        ██  ██    ████████████  ██    ██    ████████',
            '████████████████████  ██  ██████  ██  ████████  ████████  ████████',
            '██████    ████        ████  ██  ████  ██                  ████████',
            '████████████████████      ████  ██    ██  ██  ██████          ████',
            '████              ██  ██  ████  ██  ██        ██  ██    ██  ██████',
            '████  ██████████  ██  ██    ██████        ██  ██████  ████    ████',
            '████  ██      ██  ████        ██  ██  ██  ██                  ████',
            '████  ██      ██  ██  ████  ██      ████  ██    ████      ██  ████',
            '████  ██      ██  ██  ██  ████  ██  ██  ████    ██  ████  ██  ████',
            '████  ██████████  ████████  ██          ████    ██  ██  ██  ██████',
            '████              ██    ██  ██  ██████        ████████  ██  ██████',
            '██████████████████████████████████████████████████████████████████',
            '██████████████████████████████████████████████████████████████████'
        ].join('\n')

        const qr = new QRCode(0, 'M')
        // eslint-disable-next-line @typescript-eslint/no-deprecated
        qr.addData(unescape(encodeURI(sourceText)))
        qr.make()

        expect(qr.createASCII()).to.equal(correctTextData1)
        expect(qr.createASCII(1, 0)).to.equal(correctTextData2)
        expect(qr.createASCII(2)).to.equal(correctTextData3)
    }

    @test('should describe the SVG with a desc element')
    svgDesc() {
        const svg = QRCodeTest.make().createSvgTag({ title: 'Title', alt: 'Description' })

        expect(svg).to.contain('<desc id="qrcode-description">Description</desc>')
        expect(svg).to.not.contain('<description')
        expect(svg).to.contain('aria-labelledby="qrcode-title qrcode-description"')
    }

    @test('should not modify the SVG options')
    svgOptions() {
        const alt = { text: 'Description' }
        const title = { text: '', id: 'title' }
        QRCodeTest.make().createSvgTag({ alt, title })

        expect(alt).to.deep.equal({ text: 'Description' })
        expect(title).to.deep.equal({ text: '', id: 'title' })
    }

    @test('should draw rows along the y axis of a canvas')
    renderToCanvas() {
        const qr = QRCodeTest.make()
        const cellSize = 3
        const fills: Array<{ dark: boolean, x: number, y: number }> = []
        const context = {
            fillStyle: '',
            fillRect(x: number, y: number) {
                fills.push({ dark: this.fillStyle === 'black', x, y })
            }
        }
        qr.renderTo2dContext(context as unknown as CanvasRenderingContext2D, cellSize)

        expect(fills).to.have.length(qr.getModuleCount() ** 2)
        fills.forEach(({ dark, x, y }) => expect(dark).to.equal(qr.isDark(y / cellSize, x / cellSize)))
    }

    @test('should treat a data URL cell size of 0 as the default')
    dataUrlCellSize() {
        const qr = QRCodeTest.make()

        expect(qr.toDataURL(0)).to.equal(qr.toDataURL())
        expect(qr.toDataURL(0, 0)).to.equal(qr.toDataURL(2, 0))
    }

    private static make() {
        // Not symmetric along its diagonal, so a transposed rendering differs
        const qr = new QRCode(1, 'L')
        qr.addData('Hi!')
        qr.make()
        return qr
    }
}
