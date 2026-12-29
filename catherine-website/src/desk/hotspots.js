// What each object on the desk says when you zoom in on it.
// "main" objects open a full page. The rest are about me.
export const hotspots = {
  research: { main: true, name: 'Laptop', nav: 'Research', title: 'My research', text: 'I study how AI changes the way people work and communicate. I co-authored a paper accepted to ACM CHI 2027 and wrote a literature review now under review at IJSCAR.', to: '/research', cta: 'Open research' },
  sotf: { main: true, name: 'Care package', nav: 'Nonprofit', title: 'Sound of the Future', text: 'My hearing-health nonprofit has reached 240K+ people and sent out 2,500+ care packages through 7 chapters in the U.S. and abroad.', to: '/projects?open=sound-of-the-future', cta: 'Open Sound of the Future' },
  robot: { main: true, name: 'Robot', nav: 'Robotics', title: 'Team captain, VEX Robotics', text: 'Three VEX World Championship qualifications in a row, 25+ tournament championships, and younger teams I mentor along the way.', to: '/activities?open=vex', cta: 'Open VEX Robotics' },
  honors: { main: true, name: 'Trophy', nav: 'Honors', title: 'Honors and awards', text: 'From a 2nd-place state finish in Science Olympiad Tower to the Everyday Young Hero Award, given to 50 honorees internationally.', to: '/honors', cta: 'Open honors' },
  sign: { main: true, name: 'Restaurant sign', nav: 'Work experience', title: 'My work experience', text: 'I help with the front of house at a restaurant, Fang’s Bistro, and manage its Instagram. I also write a news column, run Cat’s Shop, and have supported customers at YUBAI.', to: '/experience?open=fangs-bistro', cta: 'Open my work experience' },
  work: { main: true, name: 'Newspaper and parcels', nav: 'Column and shop', title: 'Columnist and shop owner', text: 'I write a monthly tech column in English and Chinese for Southern News Group, and I run a resale business called Cat’s Shop.', to: '/experience?open=southern-news-group', cta: 'Open my column and shop' },
  camera: { main: true, name: 'Digital camera', nav: 'Photography', title: 'Meet my babies', text: 'I own two digital cameras. The Lumix has been with me since I was five, and it is where photography started for me.', to: '/about?open=cameras', cta: 'See my cameras and photos' },
  photos: { name: 'Photo prints', title: 'On my wall', text: 'Boston from across the river, a parking lot sunset, and photo booth strips from Houston.', to: '/about?open=photos', cta: 'Open my camera roll' },
  steamer: { name: 'Xiaolongbao', title: 'The soup dumpling problem', text: 'I tried to order xiaolongbao from an AI phone line and it couldn’t understand me. So I’m interviewing restaurant owners and building an app that listens better.', to: '/projects?open=restaurant-study', cta: 'Open the restaurant study' },
  drink: { name: 'Iced coffee', title: 'Always making a drink', text: 'I love coffee, and I love making different drinks. You can mix one yourself on my About page.', to: '/about?open=drinks', cta: 'See my drinks' },
  cups: { name: 'Cup collection', title: 'Yes, I collect Starbucks cups', text: 'At this point it’s just a part of me.', to: '/about?open=cups', cta: 'More about the cups' },
  stage: { name: 'Mic and fan', title: '相声 and C-pop', text: 'I love xiangsheng (Chinese crosstalk comedy), stand-up, and C-pop. I’m really big on Chinese culture.', to: '/about?open=comedy', cta: 'More about 相声 and C-pop' },
  snacks: { name: 'Snacks', title: 'Snack research', text: 'I’m a foodie, and I love trying exotic snacks. Most of them are Asian.', to: '/about?open=snacks', cta: 'Watch me try snacks' },
  ocean: { name: 'Seashell', title: 'Rather be snorkeling', text: 'I love the ocean, and I love snorkeling.', to: '/about?open=ocean', cta: 'See the underwater photos' },
  makeup: { name: 'Lipstick', title: 'Makeup, by way of Douyin', text: 'I watch tutorials on Douyin and experiment with different products.', to: '/about?open=makeup', cta: 'More about makeup' },
  cat: { name: 'The cat', title: 'You woke the cat', text: 'Cat as in Catherine, and as in Cat’s Shop. The bow is because I love Hello Kitty.', to: '/about?open=pink', cta: 'Meet Hello Kitty and me' },
  lamp: { name: 'Lamp', action: 'theme' },
};
