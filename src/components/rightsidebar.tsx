
export  default function RightSidebar() { 

  const suggestedUsers: SuggestedUser[] = [ 
    {
      id: 1,
      name: 'Radovan SkillArena',
      role: 'Founder & CEO at Trophy',
      avatarUrl: '/assets/images/Avatar.png',
    }, 
  ];

  const handleIgnore = (id: string | number) => { 
  };

  const handleFollow = (id: string | number) => { 
  };

  return (
    <div className="_right_inner_area_info _padd_t24 _padd_b24 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
      <div className="_right_inner_area_info_content _mar_b24">
        <h4 className="_right_inner_area_info_content_title _title5">
          You Might Like
        </h4>
        <a href="#" className="_right_inner_area_info_content_txt_link">
          See All
        </a>
      </div>
      
      <hr className="_underline" />

      {suggestedUsers.map((user) => (
        <div key={user.id} className="_right_inner_area_info_ppl">
          <div className="_right_inner_area_info_box">
            <img
              src={user.avatarUrl}
              alt={`${user.name}'s avatar`}
              className="_ppl_img _right_inner_area_info_box_image"
            />
            <div className="_right_inner_area_info_box_txt">
              <h4 className="_right_inner_area_info_box_title">
                {user.name}
              </h4>
              <p className="_right_inner_area_info_box_para">
                {user.role}
              </p>
            </div>
          </div>
          
          <div className="_right_info_btn_grp">
            <button
              type="button"
              className="_right_info_btn_link"
              onClick={() => handleIgnore(user.id)}
            >
              Ignore
            </button>
            <button
              type="button"
              className="_right_info_btn_link _right_info_btn_link_active"
              onClick={() => handleFollow(user.id)}
            >
              Follow
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
 