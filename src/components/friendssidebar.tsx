import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Friend {
  id: string;
  name: string;
  role: string;
  imageSrc: string;
  profileUrl: string;
  isActive: boolean;
  timeAgo?: string;
}

const friendsData: Friend[] = [
  {
    id: '1',
    name: 'Steve Jobs',
    role: 'CEO of Apple',
    imageSrc: '/assets/images/people1.png', // Note: added leading slash for Next.js public folder pathing
    profileUrl: '/profile',
    isActive: false,
    timeAgo: '5 minute ago',
  },
  {
    id: '2',
    name: 'Ryan Roslansky',
    role: 'CEO of Linkedin',
    imageSrc: '/assets/images/people2.png',
    profileUrl: '/profile',
    isActive: true,
  },
  {
    id: '3',
    name: 'Dylan Field',
    role: 'CEO of Figma',
    imageSrc: '/assets/images/people3.png',
    profileUrl: '/profile',
    isActive: true,
  },
  {
    id: '4',
    name: 'Steve Jobs',
    role: 'CEO of Apple',
    imageSrc: '/assets/images/people1.png',
    profileUrl: '/profile',
    isActive: false,
    timeAgo: '5 minute ago',
  },
  {
    id: '5',
    name: 'Ryan Roslansky',
    role: 'CEO of Linkedin',
    imageSrc: '/assets/images/people2.png',
    profileUrl: '/profile',
    isActive: true,
  },
  {
    id: '6',
    name: 'Dylan Field',
    role: 'CEO of Figma',
    imageSrc: '/assets/images/people3.png',
    profileUrl: '/profile',
    isActive: true,
  },
  {
    id: '7',
    name: 'Dylan Field',
    role: 'CEO of Figma',
    imageSrc: '/assets/images/people3.png',
    profileUrl: '/profile',
    isActive: true,
  },
  {
    id: '8',
    name: 'Steve Jobs',
    role: 'CEO of Apple',
    imageSrc: '/assets/images/people1.png',
    profileUrl: '/profile',
    isActive: false,
    timeAgo: '5 minute ago',
  },
];

export default function FriendsSidebar() {
  return (
    <div className="_layout_right_sidebar_inner">
      <div className="_feed_right_inner_area_card _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
        
        {/* Top Fixed Area: Title & Search */}
        <div className="_feed_top_fixed">
          <div className="_feed_right_inner_area_card_content _mar_b24">
            <h4 className="_feed_right_inner_area_card_content_title _title5">Your Friends</h4>
            <span className="_feed_right_inner_area_card_content_txt">
              <Link className="_feed_right_inner_area_card_content_txt_link" href="/find-friends">
                See All
              </Link>
            </span>
          </div>
          
          <form className="_feed_right_inner_area_card_form" onSubmit={(e) => e.preventDefault()}>
            <svg className="_feed_right_inner_area_card_form_svg" xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" viewBox="0 0 17 17">
              <circle cx="7" cy="7" r="6" stroke="#666" />
              <path stroke="#666" strokeLinecap="round" d="M16 16l-3-3" />
            </svg>
            <input 
              className="form-control me-2 _feed_right_inner_area_card_form_inpt" 
              type="search" 
              placeholder="input search text" 
              aria-label="Search" 
            />
          </form>
        </div>

        {/* Bottom Scrollable Area: Friends List */}
        <div className="_feed_bottom_fixed">
          {friendsData.map((friend) => (
            <div 
              key={friend.id} 
              className={`_feed_right_inner_area_card_ppl ${!friend.isActive ? '_feed_right_inner_area_card_ppl_inactive' : ''}`}
            >
              <div className="_feed_right_inner_area_card_ppl_box">
                <div className="_feed_right_inner_area_card_ppl_image">
                  <Link href={friend.profileUrl}>
                    <Image 
                      src={friend.imageSrc} 
                      alt={friend.name} 
                      className="_box_ppl_img"
                      width={40} // Adjust based on your layouts requirements
                      height={40} 
                    />
                  </Link>
                </div>
                <div className="_feed_right_inner_area_card_ppl_txt">
                  <Link href={friend.profileUrl}>
                    <h4 className="_feed_right_inner_area_card_ppl_title">{friend.name}</h4>
                  </Link>
                  <p className="_feed_right_inner_area_card_ppl_para">{friend.role}</p>
                </div>
              </div>
              
              <div className="_feed_right_inner_area_card_ppl_side">
                {friend.isActive ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 14 14">
                    <rect width="12" height="12" x="1" y="1" fill="#0ACF83" stroke="#fff" strokeWidth="2" rx="6" />
                  </svg>
                ) : (
                  <span>{friend.timeAgo}</span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}