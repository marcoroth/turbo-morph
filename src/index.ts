import morphdom from "morphdom"
import type { TurboStreamActions, StreamElement } from "@hotwired/turbo"

// morphdom >= 2.6.2 replaces a DocumentFragment with its first element child,
// so the children are moved into an element to keep all of them.
function wrapChildren(fragment: DocumentFragment) {
  const container = document.createElement("div")
  container.appendChild(fragment)

  return container
}

function morph(this: StreamElement) {
  const options = {
    childrenOnly: this.hasAttribute("children-only")
  }

  this.targetElements.forEach(element => {
    morphdom(element, options.childrenOnly ? wrapChildren(this.templateContent) : this.templateElement.innerHTML, options)
  })
}

const initialize = (streamActions: TurboStreamActions) => {
  streamActions.morph = morph
}

export default {
  initialize,
  morph
}

export {
  initialize,
  morph
}
