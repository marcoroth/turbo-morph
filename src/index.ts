import morphdom from "morphdom"
import type { TurboStreamActions, StreamElement } from "@hotwired/turbo"

// morphdom >= 2.6.2 replaces a DocumentFragment with its first element child,
// so the children are moved into an element to keep all of them.
function wrapChildren(fragment: DocumentFragment) {
  const container = document.createElement("div")
  container.appendChild(fragment)

  return container
}

// morphdom only uses the first node of the template, which can be a comment.
// For example, Rails adds one in front of every partial in development.
function withoutLeadingComments(fragment: DocumentFragment) {
  while (fragment.firstChild && isCommentOrBlank(fragment.firstChild)) {
    fragment.firstChild.remove()
  }

  return wrapChildren(fragment).innerHTML
}

function isCommentOrBlank(node: Node) {
  return node.nodeType === Node.COMMENT_NODE || (node.nodeType === Node.TEXT_NODE && !node.textContent?.trim())
}

// morphdom may remove `loading="lazy"` before `src`, which makes Turbo load the frame.
// Removing `src` first avoids that request.
function removeStaleFrameSource(fromElement: HTMLElement, toElement: HTMLElement) {
  if (fromElement.localName === "turbo-frame" && !toElement.hasAttribute("src")) {
    fromElement.removeAttribute("src")
  }

  return true
}

function morph(this: StreamElement) {
  const options = {
    childrenOnly: this.hasAttribute("children-only"),
    onBeforeElUpdated: removeStaleFrameSource
  }

  this.targetElements.forEach(element => {
    morphdom(element, options.childrenOnly ? wrapChildren(this.templateContent) : withoutLeadingComments(this.templateContent), options)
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
