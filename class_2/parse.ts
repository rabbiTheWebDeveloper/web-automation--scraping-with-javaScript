import fs from "fs";
const exist = await fs.promises
  .access("exampe.puppeteer.html", fs.constants.F_OK)
  .then(() => true)
  .catch(() => false);
let data;
if (exist) {
  data = await fs.promises.readFile("exampe.puppeteer.html", "utf-8");
} else {
  data = await fetch("https://example.com").then((res) => res.text());
  fs.promises.writeFile("exampe.puppeteer.html", data);
}
import {JSDOM} from "jsdom";
const dom = new JSDOM(data);
const document = dom.window.document;
console.log(document.querySelector("a").href);