import room1Img from '../assets/images/room1.jpeg';
import room2Img from '../assets/images/room2.jpeg';
import room3Img from '../assets/images/room3.jpeg';
import room4Img from '../assets/images/room4.jpeg';
import room5Img from '../assets/images/room5.jpeg';
import room6Img from '../assets/images/room6.jpeg';
import deluxe1Img from '../assets/images/deluxe1.jpeg';
import deluxe2Img from '../assets/images/deluxe2.jpeg';
import deluxe3Img from '../assets/images/deluxe3.jpeg';
import executiveHutImg from '../assets/images/executive-hut.jpeg';
import executiveRoomImg from '../assets/images/executive-room.jpeg';

export const roomsData = [
  {
    id: "deluxe-king",
    title: "Deluxe King Bed",
    description: "Experience true comfort in our Deluxe room with stunning views of the Katpana Desert and majestic mountains.",
    price: 150,
    image: room1Img,
    images: [room1Img, deluxe1Img, deluxe2Img],
    amenities: ["King Size Bed", "Mountain View", "Free High-Speed WiFi", "24/7 Room Service", "Mini Bar", "Air Conditioning", "Breakfast"]
  },
  {
    id: "exclusive-deluxe",
    title: "Exclusive Deluxe",
    description: "Our Exclusive Deluxe offers premium wooden interiors and expansive windows for a perfect stargazing experience.",
    price: 180,
    image: room2Img,
    images: [room2Img, deluxe3Img, room1Img],
    amenities: ["King Size Bed", "Stargazing Window", "Free High-Speed WiFi", "24/7 Room Service", "Mini Bar", "Air Conditioning", "Breakfast"]
  },
  {
    id: "family-executive",
    title: "Family Executive",
    description: "Spacious and thoughtfully designed, the Family Executive room provides the perfect retreat for your loved ones.",
    price: 220,
    image: room3Img,
    images: [room3Img, room4Img, room5Img],
    amenities: ["2 Queen Beds", "Spacious Living Area", "Free High-Speed WiFi", "24/7 Room Service", "Mini Bar", "Air Conditioning", "Family Breakfast"]
  },
  {
    id: "luxury-hut",
    title: "Luxury Hut",
    description: "Immerse yourself in nature without compromising on comfort in our signature luxury wooden huts.",
    price: 250,
    image: room4Img,
    images: [room4Img, room5Img, room6Img],
    amenities: ["King Size Bed", "Private Balcony", "Free High-Speed WiFi", "24/7 Room Service", "Mini Bar", "Air Conditioning", "Breakfast in Bed"]
  },
  {
    id: "executive-hut",
    title: "Executive Hut",
    description: "Elevated design and premium amenities define the Executive Hut. Perfect for a cozy and luxurious stay.",
    price: 300,
    image: executiveHutImg,
    images: [executiveHutImg, room2Img, room3Img],
    amenities: ["King Size Bed", "Premium Decor", "Free High-Speed WiFi", "24/7 Room Service", "Mini Bar", "Air Conditioning", "Private Jacuzzi (Soon)"]
  },
  {
    id: "luxury-executive-hut",
    title: "Luxury Executive Hut",
    description: "The pinnacle of our offerings, combining the rustic charm of a wooden hut with absolute 5-star luxury.",
    price: 450,
    image: executiveRoomImg,
    images: [executiveRoomImg, room6Img, deluxe1Img],
    amenities: ["King Size Bed", "Panoramic Views", "Free High-Speed WiFi", "Dedicated Butler", "Premium Bar", "Climate Control", "All-inclusive Dining"]
  }
];
