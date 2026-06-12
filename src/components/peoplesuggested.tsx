import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface SuggestedPerson {
  id: string;
  name: string;
  role: string;
  imageSrc: string;
  profileUrl: string;
  imageClassName: string; // Keeps the specific layout class names from your HTML
}

const suggestedPeopleData: SuggestedPerson[] = [
  {
    id: '1',
    name: 'Steve Jobs',
    role: 'CEO of Apple',
    imageSrc: '/assets/images/people1.png',
    profileUrl: '/profile',
    imageClassName: '_info_img',
  },
  {
    id: '2',
    name: 'Ryan Roslansky',
    role: 'CEO of Linkedin',
    imageSrc: '/assets/images/people2.png',
    profileUrl: '/profile',
    imageClassName: '_info_img1',
  },
  {
    id: '3',
    name: 'Dylan Field',
    role: 'CEO of Figma',
    imageSrc: '/assets/images/people3.png',
    profileUrl: '/profile',
    imageClassName: '_info_img1',
  },
];

export default function PeopleSuggested() {
  
  const handleConnect = (id: string, e: React.MouseEvent) => {
    e.preventDefault(); 
  };

  return (
    <div className="_layout_left_sidebar_inner">
      <div className="_left_inner_area_suggest _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
        
        {/* Header section */}
        <div className="_left_inner_area_suggest_content _mar_b24">
          <h4 className="_left_inner_area_suggest_content_title _title5">Suggested People</h4>
          <span className="_left_inner_area_suggest_content_txt">
            <Link className="_left_inner_area_suggest_content_txt_link" href="/suggested-people">
              See All
            </Link>
          </span>
        </div>

        {/* Suggested People List */}
        {suggestedPeopleData.map((person) => (
          <div key={person.id} className="_left_inner_area_suggest_info">
            <div className="_left_inner_area_suggest_info_box">
              
              {/* Profile Image Wrapper */}
              <div className="_left_inner_area_suggest_info_image">
                <Link href={person.profileUrl}>
                  <Image
                    src={person.imageSrc}
                    alt={`${person.name}'s profile`}
                    className={person.imageClassName}
                    width={40} // Adjust based on your CSS requirements
                    height={40}
                  />
                </Link>
              </div>

              {/* Text Info Wrapper */}
              <div className="_left_inner_area_suggest_info_txt">
                <Link href={person.profileUrl}>
                  <h4 className="_left_inner_area_suggest_info_title">{person.name}</h4>
                </Link>
                <p className="_left_inner_area_suggest_info_para">{person.role}</p>
              </div>

            </div>

            {/* Action Link Button */}
            <div className="_left_inner_area_suggest_info_link">
              <a 
                href="#0" 
                className="_info_link" 
                onClick={(e) => handleConnect(person.id, e)}
              >
                Connect
              </a>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}