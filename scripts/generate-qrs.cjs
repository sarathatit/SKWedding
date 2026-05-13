const QRCode = require("qrcode");

const qrCodes = [
  {
    file: "src/assets/qr/qr-june-23.svg",
    url: "https://www.google.com/maps/place/Sri+Annamalaiyar+Thirumana+Mahal/@10.4642861,77.4721528,893m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3ba9ddbd8e3d5c41:0xd78b94f2d4642536!8m2!3d10.4642808!4d77.4747277!16s%2Fg%2F11h38rpyx3!5m1!1e2?authuser=0&entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    file: "src/assets/qr/qr-june-24.svg",
    url: "https://www.google.com/maps/place/Lord+Murugan+Temple+-+Thiru+Aavinnankudi/@10.4443758,77.5139362,893m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3ba9de61e0bca623:0x4efc60c433416126!8m2!3d10.4443705!4d77.5165111!16s%2Fg%2F1thp_4gg!5m1!1e2?authuser=0&entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    file: "src/assets/qr/qr-june-25.svg",
    url: "https://maps.app.goo.gl/Xoz41XX5jvVQbzgH9",
  },
];

Promise.all(
  qrCodes.map(({ file, url }) =>
    QRCode.toFile(file, url, {
      type: "svg",
      margin: 1,
      color: {
        dark: "#342321",
        light: "#fffaf1",
      },
    }),
  ),
).then(() => {
  console.log("QR assets generated.");
});
