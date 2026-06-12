import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const feedEventsData: FeedEvent[] = [
  {
    id: '1',
    day: '10',
    month: 'Jul',
    title: 'No more terrorism no more cry',
    imageSrc: '/assets/images/feed_event1.png',
    singleEventUrl: '/events/event-single',
    attendeesCount: 17,
  },
  {
    id: '2',
    day: '10',
    month: 'Jul',
    title: 'No more terrorism no more cry',
    imageSrc: '/assets/images/feed_event1.png',
    singleEventUrl: '/events/event-single',
    attendeesCount: 17,
  },
];

export default function LeftSidebarEvents() {
  const handleGoingClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();  
  };

  return (
    <div className="_layout_left_sidebar_inner">
      <div className="_left_inner_area_event _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
        
        {/* Header Section */}
        <div className="_left_inner_event_content">
          <h4 className="_left_inner_event_title _title5">Events</h4>
          <Link href="/events" className="_left_inner_event_link">
            See all
          </Link>
        </div>

        {/* Dynamic Card List */}
        {feedEventsData.map((event) => (
          <Link key={event.id} className="_left_inner_event_card_link" href={event.singleEventUrl}>
            <div className="_left_inner_event_card">
              
              {/* Event Image Wrapper */}
              <div className="_left_inner_event_card_iamge">
                <Image 
                  src={event.imageSrc} 
                  alt="Event Image" 
                  className="_card_img"
                  width={220} // Adjust width to fit your CSS sidebar requirements
                  height={120} 
                  unoptimized // Add this if you face the local asset 400 error again
                />
              </div>

              {/* Event Text & Date Row */}
              <div className="_left_inner_event_card_content">
                <div className="_left_inner_card_date">
                  <p className="_left_inner_card_date_para">{event.day}</p>
                  <p className="_left_inner_card_date_para1">{event.month}</p>
                </div>
                <div className="_left_inner_card_txt">
                  <h4 className="_left_inner_event_card_title">{event.title}</h4>
                </div>
              </div>

              <hr className="_underline" />

              {/* Attendance & RSVP Row */}
              <div className="_left_inner_event_bottom">
                <p className="_left_iner_event_bottom">{event.attendeesCount} People Going</p> 
                <button 
                  type="button"
                  className="_left_iner_event_bottom_link"
                  onClick={(e) => handleGoingClick(event.id, e)}
                >
                  Going
                </button>
              </div>

            </div>
          </Link>
        ))}

      </div>
    </div>
  );
}