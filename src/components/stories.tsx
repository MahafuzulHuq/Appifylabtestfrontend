export default function FeedStories() {
  return (
    <div className="_layout_middle_inner">
      <div className="_feed_inner_ppl_card _mar_b16">
        <div className="row">
          {[
            "card_ppl1.png",
            "card_ppl2.png",
            "card_ppl3.png",
            "card_ppl4.png",
          ].map((img, i) => (
            <div key={i} className="col-xl-3 col-lg-3 col-md-4 col-sm-4">
              <div
                className={
                  i === 0
                    ? "_feed_inner_profile_story _b_radious6"
                    : "_feed_inner_public_story _b_radious6"
                }
              >
                <img
                  src={`/assets/images/${img}`}
                  alt=""
                  className={
                    i === 0 ? "_profile_story_img" : "_public_story_img"
                  }
                />
                {i === 0 && (
                  <p className="_feed_inner_story_para">Your Story</p>
                )}
                {i > 0 && (
                  <p className="_feed_inner_pulic_story_para">Ryan Roslansky</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="_feed_inner_ppl_card_mobile _mar_b16">
        <div className="_feed_inner_ppl_card_area">
          <ul className="_feed_inner_ppl_card_area_list">
            {/* Item 1: Your Story */}
            <li className="_feed_inner_ppl_card_area_item">
              <a href="#0" className="_feed_inner_ppl_card_area_link">
                <div className="_feed_inner_ppl_card_area_story">
                  <img
                    src="assets/images/mobile_story_img.png"
                    alt="Image"
                    className="_card_story_img"
                  />
                  <div className="_feed_inner_ppl_btn">
                    <button className="_feed_inner_ppl_btn_link" type="button">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        fill="none"
                        viewBox="0 0 12 12"
                      >
                        <path
                          stroke="#fff"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 2.5v7M2.5 6h7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <p className="_feed_inner_ppl_card_area_link_txt">Your Story</p>
              </a>
            </li>

            {/* Item 2: Active Story */}
            <li className="_feed_inner_ppl_card_area_item">
              <a href="#0" className="_feed_inner_ppl_card_area_link">
                <div className="_feed_inner_ppl_card_area_story_active">
                  <img
                    src="assets/images/mobile_story_img1.png"
                    alt="Image"
                    className="_card_story_img1"
                  />
                </div>
                <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
              </a>
            </li>

            {/* Item 3: Inactive Story */}
            <li className="_feed_inner_ppl_card_area_item">
              <a href="#0" className="_feed_inner_ppl_card_area_link">
                <div className="_feed_inner_ppl_card_area_story_inactive">
                  <img
                    src="assets/images/mobile_story_img2.png"
                    alt="Image"
                    className="_card_story_img1"
                  />
                </div>
                <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
              </a>
            </li>

            {/* Item 4: Active Story */}
            <li className="_feed_inner_ppl_card_area_item">
              <a href="#0" className="_feed_inner_ppl_card_area_link">
                <div className="_feed_inner_ppl_card_area_story_active">
                  <img
                    src="assets/images/mobile_story_img1.png"
                    alt="Image"
                    className="_card_story_img1"
                  />
                </div>
                <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
              </a>
            </li>

            {/* Item 5: Inactive Story */}
            <li className="_feed_inner_ppl_card_area_item">
              <a href="#0" className="_feed_inner_ppl_card_area_link">
                <div className="_feed_inner_ppl_card_area_story_inactive">
                  <img
                    src="assets/images/mobile_story_img2.png"
                    alt="Image"
                    className="_card_story_img1"
                  />
                </div>
                <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
              </a>
            </li>

            {/* Item 6: Active Story */}
            <li className="_feed_inner_ppl_card_area_item">
              <a href="#0" className="_feed_inner_ppl_card_area_link">
                <div className="_feed_inner_ppl_card_area_story_active">
                  <img
                    src="assets/images/mobile_story_img1.png"
                    alt="Image"
                    className="_card_story_img1"
                  />
                </div>
                <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
              </a>
            </li>

            {/* Item 7: Default Story Layout */}
            <li className="_feed_inner_ppl_card_area_item">
              <a href="#0" className="_feed_inner_ppl_card_area_link">
                <div className="_feed_inner_ppl_card_area_story">
                  <img
                    src="assets/images/mobile_story_img.png"
                    alt="Image"
                    className="_card_story_img"
                  />
                </div>
                <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
              </a>
            </li>

            {/* Item 8: Active Story */}
            <li className="_feed_inner_ppl_card_area_item">
              <a href="#0" className="_feed_inner_ppl_card_area_link">
                <div className="_feed_inner_ppl_card_area_story_active">
                  <img
                    src="assets/images/mobile_story_img1.png"
                    alt="Image"
                    className="_card_story_img1"
                  />
                </div>
                <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
