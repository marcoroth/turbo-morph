import { describe, it, assert } from "vitest"
import { fixture, executeStream, registerAction } from "./test_helpers"

registerAction()

describe("morph", () => {
  describe("default", () => {
    it("should morph the target element itself", async () => {
      const container = await fixture('<div id="element" class="old"><p>old</p></div>')
      const element = document.querySelector("#element")

      await executeStream(
        '<turbo-stream action="morph" target="element"><template><div id="element" class="new"><p>a</p><p>b</p></div></template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element" class="new"><p>a</p><p>b</p></div>')
      assert.equal(document.querySelector("#element"), element)
    })
  })

  describe("children-only", () => {
    it("should keep all template children", async () => {
      const container = await fixture('<div id="element" class="kept"><p>old</p></div>')
      const paragraph = container.querySelector("p")

      await executeStream(
        '<turbo-stream action="morph" target="element" children-only><template><p>a</p><p>b</p></template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element" class="kept"><p>a</p><p>b</p></div>')
      assert.equal(container.querySelector("p"), paragraph)
    })

    it("should morph multiple targets", async () => {
      const container = await fixture('<div class="target"></div><section class="target"><p>old</p></section>')

      await executeStream(
        '<turbo-stream action="morph" targets=".target" children-only><template><p>a</p><p>b</p></template></turbo-stream>',
      )

      assert.equal(
        container.innerHTML,
        '<div class="target"><p>a</p><p>b</p></div><section class="target"><p>a</p><p>b</p></section>',
      )
    })

    it("should support text-only templates", async () => {
      const container = await fixture('<div id="element"><p>old</p></div>')

      await executeStream(
        '<turbo-stream action="morph" target="element" children-only><template>just text</template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element">just text</div>')
    })

    it("should support mixed text and element children", async () => {
      const container = await fixture('<div id="element"><p>old</p></div>')

      await executeStream(
        '<turbo-stream action="morph" target="element" children-only><template>one <b>two</b> three</template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element">one <b>two</b> three</div>')
    })

    it("should empty the target for an empty template", async () => {
      const container = await fixture('<div id="element"><p>old</p></div>')

      await executeStream(
        '<turbo-stream action="morph" target="element" children-only><template></template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element"></div>')
    })
  })
})
