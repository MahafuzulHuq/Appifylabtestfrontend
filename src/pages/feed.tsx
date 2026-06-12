import axios from "axios";
import Link from "next/link";
import { ChangeEvent, useRef, useState } from "react";
import { useRouter } from "next/router";
//import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAuth } from "@/context/AuthContext";
import ModeSwitcher from "@/components/modeswitcher";
import FriendsSidebar from "@/components/friendssidebar";
import PeopleSuggested from "@/components/peoplesuggested";
import EventsCard from "@/components/eventscard";
import FeedStories from "@/components/stories";
import FeedTextArea from "@/components/feedtextarea";
import TimelinePost from "@/components/timelinepost";
import LeftSidebar from "@/components/leftsidebar";
import RightSidebar from "@/components/rightsidebar";
import { withAuth } from "@/components/withAuth"; // 🌟 Import your wrapper

function FeedPage() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  useEffect(() => { 
    if (!loading && !user) { 
      router.push("/login");
    }
  }, [user, loading, router]); 
  const [showNotify, setShowNotify] = useState(false);
  const [showProfileDrop, setShowProfileDrop] = useState(false); 
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const [imageFile, setImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [refreshTrigger, setRefreshTrigger] = useState<boolean>(false);

  const selectedFile = fileInputRef.current?.files
    ? fileInputRef.current.files[0]
    : null;

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) { 
      setImageFile(files[0]);
    }
  };

  const handleCreateUser = async () => {
    if (!imageFile) return;

    const formData = new FormData();
    if (imageFile) {
      formData.append("image", imageFile); 
    } else { 
    }

    try {
      const response = await axios.post(`${apiUrl}/api/auth/update`, formData, {
        withCredentials: true,
      });
      triggerRefresh(); 
    } catch (err: any) {
      
    }
  };

  const triggerRefresh = () => {
    setRefreshTrigger((prev) => !prev);
  };

  return (
    <div className="_layout _layout_main_wrapper">
      <ModeSwitcher />
      <div className="_layout _layout_main_wrapper">
        <div className="_main_layout">
          {/* Navbar */}
          <nav className="navbar navbar-expand-lg navbar-light _header_nav _padd_t10">
            <div className="container _custom_container">
              <div className="_logo_wrap">
                <Link className="navbar-brand" href="/feed">
                  <img
                    src="/assets/images/logo.svg"
                    alt="Logo"
                    className="_nav_logo"
                  />
                </Link>
              </div>
              <button
                className="navbar-toggler bg-light"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent"
              >
                <div className="_header_form ms-auto">
                  <div className="_header_form_grp">
                    <svg
                      className="_header_form_svg"
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      fill="none"
                      viewBox="0 0 17 17"
                    >
                      <circle cx="7" cy="7" r="6" stroke="#666" />
                      <path
                        stroke="#666"
                        strokeLinecap="round"
                        d="M16 16l-3-3"
                      />
                    </svg>
                    <input
                      className="form-control me-2 _inpt1"
                      type="search"
                      placeholder="input search text"
                    />
                  </div>
                </div>
                <ul className="navbar-nav mb-2 mb-lg-0 _header_nav_list ms-auto _mar_r8">
                  <li className="nav-item _header_nav_item">
                    <Link
                      className="nav-link _header_nav_link_active _header_nav_link"
                      href="/feed"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="21"
                        fill="none"
                        viewBox="0 0 18 21"
                      >
                        <path
                          className="_home_active"
                          stroke="#000"
                          strokeWidth="1.5"
                          strokeOpacity=".6"
                          d="M1 9.924c0-1.552 0-2.328.314-3.01.313-.682.902-1.187 2.08-2.196l1.143-.98C6.667 1.913 7.732 1 9 1c1.268 0 2.333.913 4.463 2.738l1.142.98c1.179 1.01 1.768 1.514 2.081 2.196.314.682.314 1.458.314 3.01v4.846c0 2.155 0 3.233-.67 3.902-.669.67-1.746.67-3.901.67H5.57c-2.155 0-3.232 0-3.902-.67C1 18.002 1 16.925 1 14.77V9.924z"
                        />
                        <path
                          className="_home_active"
                          stroke="#000"
                          strokeOpacity=".6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M11.857 19.341v-5.857a1 1 0 00-1-1H7.143a1 1 0 00-1 1v5.857"
                        />
                      </svg>
                    </Link>
                  </li>
                  <li className="nav-item _header_nav_item">
                    <Link
                      className="nav-link _header_nav_link"
                      href="/friend-request"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="26"
                        height="20"
                        fill="none"
                        viewBox="0 0 26 20"
                      >
                        <path
                          fill="#000"
                          fillOpacity=".6"
                          fillRule="evenodd"
                          d="M12.79 12.15h.429c2.268.015 7.45.243 7.45 3.732 0 3.466-5.002 3.692-7.415 3.707h-.894c-2.268-.015-7.452-.243-7.452-3.727 0-3.47 5.184-3.697 7.452-3.711l.297-.001h.132zm9.343-2.224c2.846.424 3.444 1.751 3.444 2.79 0 .636-.251 1.794-1.931 2.43a.882.882 0 01-1.137-.506.873.873 0 01.51-1.13c.796-.3.796-.633.796-.793 0-.511-.654-.868-1.944-1.06a.878.878 0 01-.741-.996.886.886 0 011.003-.735zM12.789 0c2.96 0 5.368 2.392 5.368 5.33 0 2.94-2.407 5.331-5.368 5.331h-.031a5.329 5.329 0 01-3.782-1.57C7.423 2.392 9.83 0 12.789 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </Link>
                  </li>
                  <li className="nav-item _header_nav_item">
                    <span
                      className="nav-link _header_nav_link _header_notify_btn"
                      onClick={() => setShowNotify(!showNotify)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="22"
                        fill="none"
                        viewBox="0 0 20 22"
                      >
                        <path
                          fill="#000"
                          fillOpacity=".6"
                          fillRule="evenodd"
                          d="M9.527 0c4.58 0 7.657 3.543 7.657 6.85 0 1.702.436 2.424.899 3.19.457.754.976 1.612.976 3.233-.36 4.14-4.713 4.478-9.531 4.478-4.818 0-9.172-.337-9.528-4.413-.003-1.686.515-2.544.973-3.299l.161-.27c.398-.679.737-1.417.737-2.918C1.871 3.543 4.948 0 9.528 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="_counting">6</span>
                      <div
                        className={`_notification_dropdown ${showNotify ? "show" : ""}`}
                      >
                        <div className="_notifications_content">
                          <h4 className="_notifications_content_title">
                            Notifications
                          </h4>
                        </div>
                        <div className="_notifications_drop_box">
                          <div className="_notifications_drop_btn_grp">
                            <button className="_notifications_btn_link">
                              All
                            </button>
                            <button className="_notifications_btn_link1">
                              Unread
                            </button>
                          </div>
                          <div className="_notifications_all">
                            {[...Array(6)].map((_, i) => (
                              <div className="_notification_box" key={i}>
                                <div className="_notification_image">
                                  <img
                                    src={
                                      i % 2 === 0
                                        ? "/assets/images/friend-req.png"
                                        : "/assets/images/profile-1.png"
                                    }
                                    alt=""
                                    className="_notify_img"
                                  />
                                </div>
                                <div className="_notification_txt">
                                  <p className="_notification_para">
                                    <span className="_notify_txt_link">
                                      Steve Jobs
                                    </span>{" "}
                                    posted a link in your timeline.
                                  </p>
                                  <div className="_nitification_time">
                                    <span>42 minutes ago</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </span>
                  </li>
                  <li className="nav-item _header_nav_item">
                    <Link className="nav-link _header_nav_link" href="/chat">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="23"
                        height="22"
                        fill="none"
                        viewBox="0 0 23 22"
                      >
                        <path
                          fill="#000"
                          fillOpacity=".6"
                          fillRule="evenodd"
                          d="M11.43 0c2.96 0 5.743 1.143 7.833 3.22 4.32 4.29 4.32 11.271 0 15.562C17.145 20.886 14.293 22 11.405 22c-1.575 0-3.16-.33-4.643-1.012-.437-.174-.847-.338-1.14-.338-.338.002-.793.158-1.232.308-.9.307-2.022.69-2.852-.131-.826-.822-.445-1.932-.138-2.826.152-.44.307-.895.307-1.239 0-.282-.137-.642-.347-1.161C-.57 11.46.322 6.47 3.596 3.22A11.04 11.04 0 0111.43 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="_counting">2</span>
                    </Link>
                  </li>
                </ul>

                {/* Profile */}
                <div className="_header_nav_profile">
                  <div className="_header_nav_profile_image">
                    <img
                      src={
                        user?.avatarUrl
                          ? `${apiUrl}${user.avatarUrl}`
                          : "/assets/images/avatar.png"
                      }
                      alt="Profile"
                      className="_nav_profile_img"
                    />
                  </div>
                  <div className="_header_nav_dropdown">
                    <p className="_header_nav_para">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <button
                      className="_header_nav_dropdown_btn"
                      type="button"
                      onClick={() => setShowProfileDrop(!showProfileDrop)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="6"
                        fill="none"
                        viewBox="0 0 10 6"
                      >
                        <path
                          fill="#112032"
                          d="M5 5l.354.354L5 5.707l-.354-.353L5 5zm4.354-3.646l-4 4-.708-.708 4-4 .708.708zm-4.708 4l-4-4 .708-.708 4 4-.708.708z"
                        />
                      </svg>
                    </button>
                  </div>
                  <div
                    className={`_nav_profile_dropdown _profile_dropdown ${showProfileDrop ? "show" : ""}`}
                  >
                    <div className="_nav_profile_dropdown_info">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*" // Restricts the picker to images only
                        style={{ display: "none" }} // Keeps it invisible
                      />
                      <img
                        onClick={handleImageClick}
                        src={
                          user?.avatarUrl
                            ? `${apiUrl}${user.avatarUrl}`
                            : "/assets/images/avatar.png"
                        }
                        alt="Profile"
                        className="_nav_drop_img"
                      />
                      <div className="_nav_profile_dropdown_info_txt">
                        <h4 className="_nav_dropdown_title">
                          {user?.firstName} {user?.lastName}
                        </h4>
                        <Link href="/profile" className="_nav_drop_profile">
                          View Profile
                        </Link>
                        <button
                          style={{ height: "10px" }}
                          type="button"
                          className="_feed_inner_text_area_btn_link btn-sm"
                          onClick={handleCreateUser}
                        >
                          {" "}
                          +{" "}
                        </button>
                      </div>
                    </div>
                    <hr />
                    <ul className="_nav_dropdown_list">
                      {["Settings", "Help & Support", "Log Out"].map((item) => (
                        <li
                          key={item}
                          className="_nav_dropdown_list_item"
                          onClick={logout}
                        >
                          <Link href="" className="_nav_dropdown_link">
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Mobile Bottom Nav */}
          <div className="_mobile_navigation_bottom_wrapper">
            <ul className="_mobile_navigation_bottom_list">
              <li className="_mobile_navigation_bottom_item">
                <Link
                  href="/feed"
                  className="_mobile_navigation_bottom_link _mobile_navigation_bottom_link_active"
                >
                  {/* <img src="/assets/images/home.svg" alt="Home" /> */}
                </Link>
              </li>
              <li className="_mobile_navigation_bottom_item">
                <Link
                  href="/friend-request"
                  className="_mobile_navigation_bottom_link"
                >
                  {/* <img src="/assets/images/friends.svg" alt="Friends" /> */}
                </Link>
              </li>
              <li className="_mobile_navigation_bottom_item">
                <Link href="#" className="_mobile_navigation_bottom_link">
                  {/* <img src="/assets/images/bell.svg" alt="Notify" /> */}
                  <span className="_counting">6</span>
                </Link>
              </li>
              <li className="_mobile_navigation_bottom_item">
                <Link href="/chat" className="_mobile_navigation_bottom_link">
                  {/* <img src="/assets/images/chat.svg" alt="Chat" /> */}
                  <span className="_counting">2</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Main Layout */}
          <div className="container _custom_container">
            <div className="_layout_inner_wrap">
              <div className="row">
                {/* Left Sidebar */}
                <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                  <div className="_layout_left_sidebar_wrap">
                    {/* Explore */}
                    <LeftSidebar />

                    {/* Suggested People */}
                    <PeopleSuggested />

                    {/* Events */}
                    <EventsCard />
                  </div>
                </div>

                {/* Middle Feed */}
                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                  <div className="_layout_middle_wrap">
                    {/* Stories */}
                    <FeedStories />

                    {/* Post Box */}
                    <FeedTextArea onPostCreated={triggerRefresh} />

                    {/* Timeline Post */}
                    <TimelinePost refreshTrigger={refreshTrigger} />
                  </div>
                </div>

                {/* Right Sidebar */}
                <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                  <div className="_layout_right_sidebar_wrap">
                    {/* You Might Like */}
                    <RightSidebar />

                    {/* Friends List */}
                    <FriendsSidebar />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// 🌟 CRITICAL: Wrap your page export here to lock the route!
export default withAuth(FeedPage);
