import Navbar from "./components/Navbar"
import NavbarSmall from "./components/NavbarSmall"
import ProfileCard from "./components/ProfileCard"
import Accordion from "./components/Accordion"
import Interests from "./components/Interests"
import AlertBox from "./components/AlertBox"
import PostBox from "./components/PostBox"
import Post from "./components/Post"
import EventCard from "./components/EventCard"
import FriendRequestCard from "./components/FriendRequestCard"
import AdsCard from "./components/AdsCard"
import BugCard from "./components/BugCard"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="w3-theme-l5">
      <Navbar />
      <NavbarSmall />
      
      <div className="w3-container w3-content" style={{ maxWidth: "1400px", marginTop: "80px" }}>
        <div className="w3-row">
          {/* Columna izquierda */}
          <div className="w3-col m3">
            <ProfileCard />
            <Accordion />
            <Interests />
            <AlertBox />
          </div>

          {/* Columna central */}
          <div className="w3-col m7">
            <PostBox />
            <Post autor="John Doe" tiempo="1 min" texto="Lorem ipsum..." />
            <Post autor="Jane Doe" tiempo="16 min" texto="Lorem ipsum..." />
            <Post autor="Angie Jane" tiempo="32 min" texto="Have you seen this?" />
          </div>

          {/* Columna derecha */}
          <div className="w3-col m2">
            <EventCard />
            <FriendRequestCard />
            <AdsCard />
            <BugCard />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

