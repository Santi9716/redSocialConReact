import React from "react"

export default function AlertBox() {
  return (
    <>
    <div className="w3-container w3-display-container w3-round w3-theme-d2 w3-margin-bottom w3-hide-small">
      <span
        className="w3-button w3-theme-d2 w3-display-topright"
        title="Close"
        onClick={() => {}}
      >
        <i className="fa fa-remove"></i>
      </span>
      <p><strong>Hey!</strong></p>
      <p>People are looking at your profile. Find out who.</p>
    </div>
    </>
  )
}
