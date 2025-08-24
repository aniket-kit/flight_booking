import logo from './landing_page_assets/logo.png'
import menu_black from './landing_page_assets/menu-black.png'
import close_black from './landing_page_assets/close-black.png'
import world_map from './landing_page_assets/world_map.png'
import google from './landing_page_assets/google.png'
import apple from './landing_page_assets/apple.png'
import facebook from './landing_page_assets/facebook.png'
import facebook_color from './landing_page_assets/facebook_color.png'
import x_close from './landing_page_assets/x_close.png'
import instagram from './landing_page_assets/instagram.png'
import twitter from './landing_page_assets/twitter.png'
import departure from './landing_page_assets/departure.png'
import arrival from './landing_page_assets/arrival.png'
import calender from './landing_page_assets/calendar.png'
import person from './landing_page_assets/person.png'
import arrowright from './landing_page_assets/arrowRight.svg'
import Business_Seats from './landing_page_assets/Business_Seats.png'
import Economy_Seats from './landing_page_assets/Economy Seats.png'
import shanghai from './landing_page_assets/shanghai.png'
import sydney from './landing_page_assets/sydney.png'
import kyoto from './landing_page_assets/kyoto.png'
import kenya from './landing_page_assets/kenya.png'
import explore_1 from './landing_page_assets/explore_img_1.png'
import explore_2 from './landing_page_assets/explore_img_2.png'
import explore_3 from './landing_page_assets/explore_img_3.png'
import review_1 from './landing_page_assets/review_img_!.png'
import review_2 from './landing_page_assets/review_img_2.png'
import review_3 from './landing_page_assets/review_img_3.png'
import app_store from './landing_page_assets/app store.png'
import google_play from './landing_page_assets/google play.png'
import bags from './landing_page_assets/bags.png'
import hotel_hero from './landing_page_assets/hotel_hero.jpg'
import iceland from './landing_page_assets/iceland.png'
import singapore from './landing_page_assets/singapore.png'
import taiwan from './landing_page_assets/taiwan.png'

export const assets = {
    logo,
    menu_black,
    close_black,
    world_map,
    google,
    apple,
    facebook,
    facebook_color,
    x_close,
    instagram,
    twitter,
    departure,
    arrival,
    calender,
    person,
    arrowright,
    Business_Seats,
    Economy_Seats,
    google_play,
    app_store,
    bags,
    hotel_hero
}

export const TravelGuides_data=[
    {
    title: 'Seljalandsfoss, Iceland',
    desc: "Aerial photography tour of famous waterfalls",
    image: iceland,
  },
  {
    title: 'Super Tree Grove, Singapore,',
    desc: 'Towering gardens with colorful canopies',
    image: singapore,
  },
  {
    title: 'Taipei 101, Taiwan',
    desc: 'Previously the world’s tallest skyscraper',
    image: taiwan,
  },
]
export const FlightDeals_data = [
  {
    title: 'The Bund, Shanghai',
    city: 'Shanghai',
    desc: "China's most international city",
    price: '$598',
    image: shanghai,
  },
  {
    title: 'Sydney Opera House,',
    city: 'Sydney',
    desc: 'Take a stroll along the famous harbor',
    price: '$981',
    image: sydney,
  },
  {
    title: 'Kōdaiji Temple, Kyoto',
    city: 'Kyoto',
    desc: 'Step back in time in the Gion district',
    price: '$633',
    image: kyoto,
  },
  {
    title: 'Tsavo National Park, Kenya',
    city: 'Kenya',
    desc: 'One of the oldest parks in Kenya',
    price: '$1,248',
    image: kenya,
  },
];

export const Explore_data = [
  {
    title: 'Stay among the atolls in ',
    city: 'Maldives',
    desc: "From the 2nd century AD, the islands were known as the 'Money Isles' due to the abundance of cowry shells, a currency of the early ages.",
    image: explore_1,
  },
  {
    title: 'Experience the Ourika Valley in',
    city: 'Morocco',
    desc: "Morocco's Hispano-Moorish architecture blends influences from Berber culture, Spain, and contemporary artistic currents in the Middle East.",
    image: explore_2,
  },
  {
    title: 'Live traditionally in',
    city: 'Mongolia',
    desc: 'Traditional Mongolian yurts consists of an angled latticework of wood or bamboo for walls, ribs, and a wheel.',
    image: explore_3,
  },
];

export const Review_data = [
  {
    name: 'Yifei Chen',
    location: 'Seoul, South Korea',
    date: 'April 2019',
    stars: 5,
    text: 'What a great experience using Tripma! I booked all of my flights for my gap year through Tripma and never had any issues. When I had to cancel a flight because of an emergency, Tripma support helped me',
    image: review_1,
  },
  {
    name: 'Kaori Yamaguchi',
    location: 'Honolulu, Hawaii',
    date: 'February 2017',
    stars: 4,
    text: 'My family and I visit Hawaii every year, and we usually book our flights using other services. Tripma was recommended to us by a long time friend, and I’m so glad we tried it out! The process was easy and',
    image: review_2,
  },
  {
    name: 'Anthony Lewis',
    location: 'Berlin, Germany',
    date: 'April 2019',
    stars: 5,
    text: 'When I was looking to book my flight to Berlin from LAX, Tripma had the best browsing experience so I figured I’d give it a try. It was my first time using Tripma, but I’d definitely recommend it to a friend and use it for',
    image: review_3,
  },
];
