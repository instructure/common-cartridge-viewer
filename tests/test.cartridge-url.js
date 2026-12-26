import { ClientFunction, Selector } from "testcafe";

const port = process.env.PORT || 5000;
fixture`Cartridge URL form`.page`http://localhost:${port}/`;

const getParameter = ClientFunction(key =>
  new URLSearchParams(window.location.search).get(key)
);

for (const [file, key] of [
  ["single-page.imscc", "cartridge"],
  ["grouptest.zip", "cartridge"],
  ["course-1/imsmanifest.xml", "manifest"]
]) {
  test(`Preserves query and fragment when opening ${file}`, async t => {
    const url = `/test-cartridges/${file}?version=1.2&download=1#preview`;
    await t
      .typeText(Selector('input[name="src"]'), url, { paste: true })
      .click(Selector('button[type="submit"]'))
      .expect(getParameter(key))
      .eql(url);
  });
}
