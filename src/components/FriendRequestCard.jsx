import React from "react"

export default function FriendRequestCard() {
  return (
    <>
    <div className="w3-container w3-card w3-white w3-round w3-margin">
      <br />
      <img
        src="https://www.w3schools.com/w3images/avatar6.png"
        alt="Avatar"
        className="w3-left w3-circle w3-margin-right"
        style={{ width: "60px" }}
      />
      <span className="w3-right w3-opacity">1 hour</span>
      <h4>Mike Ross</h4>
      <br />
      <hr className="w3-clear" />
      <p>Mike Ross wants to add you as a friend</p>
      <button type="button" className="w3-button w3-green w3-margin-bottom">
        <i className="fa fa-check"></i> &nbsp;Accept
      </button>
      <button type="button" className="w3-button w3-red w3-margin-bottom">
        <i className="fa fa-times"></i> &nbsp;Decline
      </button>
    </div>
    </>
  )
}
