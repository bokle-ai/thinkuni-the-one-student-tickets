import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from "react";
import EntertaimentProductCard from "../../shared/EntertainmentProductCard";
import { Film } from "lucide-react";

const NextArrow = ({ onClick }) => {
    return (
      <button
        className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-full w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center z-10 focus:outline-none"
        onClick={onClick}
        aria-label="Next slide"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    );
  };

const PrevArrow = ({ onClick }) => {
    return (
        <button
        className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-full w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center z-10 focus:outline-none"
        onClick={onClick}
        aria-label="Previous slide"
        >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        </button>
    );
};


export default function EntertainmentCarousel(){
    const settings = {
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
          { breakpoint: 1280, settings: { slidesToShow: 4 } },
          { breakpoint: 1024, settings: { slidesToShow: 3 } },
          { breakpoint: 768, settings: { slidesToShow: 2 } },
          { breakpoint: 480, settings: { slidesToShow: 1 } },
        ],
    };

    const [event, setEvent] = useState([
              {
                  "_id": "67e5ba106539573e4cc45233",
                  "eventName": "Retweet555",
                  "eventID": "retweet",
                  "eventTag": [
                      "Musical",
                      "Comedy Show",
                      "Arts & Culture"
                  ],
                  "eventLocation": {
                      "place": "",
                      "latitude": "",
                      "longitude": "",
                      "address": "",
                      "venueNotDecided": true,
                      "_id": "67e59e8c471ed2a1c92d1210"
                  },
                  "eventDate": {
                      "startDate": "2025-03-29T00:00:00.000Z",
                      "endDate": "2025-03-29T00:00:00.000Z",
                      "_id": "67e59e8c471ed2a1c92d1211"
                  },
                  "eventTime": {
                      "startTime": 1743273960,
                      "endTime": 1743284760,
                      "_id": "67e59e8c471ed2a1c92d1212"
                  },
                  "eventDeadline": "2025-03-28T00:00:00.000Z",
                  "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.\n\nIt was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.\n\nhere, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).\n\n\nWhere does it come from?\nContrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of \"de Finibus Bonorum et Malorum\" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, \"Lorem ipsum dolor sit amet..\", comes from a line in section 1.10.32.\n\nThe standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from \"de Finibus Bonorum et Malorum\" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.\n\nWhere can I get some?\nThere are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.\n",
                  "ticketTypes": [
                      {
                          "id": 1,
                          "type": "general",
                          "price": 1000,
                          "quantity": 10,
                          "studentPrice": 0,
                          "offerPrice": 0,
                          "description": "sdf",
                          "_id": "67e59e8c471ed2a1c92d1213"
                      }
                  ],
                  "isOfferProvided": false,
                  "offers": {
                      "studentOffer": 0,
                      "offer": 0,
                      "_id": "67e59e8c471ed2a1c92d1214"
                  },
                  "isExclusivePartner": false,
                  "wristTagsApplicable": false,
                  "tagsDelivery": {
                      "isTagsDelivered": false,
                      "isTagsPickup": false,
                      "_id": "67e59e8c471ed2a1c92d1215"
                  },
                  "featuredImage": "https://thinkuni.s3.ap-south-1.amazonaws.com/6926c365-58f3-4f74-9551-38356922296d.jpg",
                  "thumbnail": "https://thinkuni.s3.ap-south-1.amazonaws.com/37648f19-f6e2-4e74-8734-cb813e472b18.jpg",
                  "gallery": [],
                  "layoutChart": "",
                  "eventVideo": "https://www.youtube.com/watch?v=pkYVOmU3MgA",
                  "languages": [
                      "tamil"
                  ],
                  "isOpenEvent": false,
                  "rules": [
                      {
                          "label": "Kids Friendly",
                          "value": "fsf",
                          "_id": "67e59e8c471ed2a1c92d1216"
                      },
                      {
                          "label": "Pet Friendly",
                          "value": "wfwe",
                          "_id": "67e59e8c471ed2a1c92d1217"
                      },
                      {
                          "label": "Best Suited For Ages",
                          "value": "fegerv",
                          "_id": "67e59e8c471ed2a1c92d1218"
                      },
                      {
                          "label": "Tickets Needed For",
                          "value": "fwrrvfesv",
                          "_id": "67e59e8c471ed2a1c92d1219"
                      },
                      {
                          "label": "Seating Arrangement",
                          "value": "fwrrerge",
                          "_id": "67e59e8c471ed2a1c92d121a"
                      }
                  ],
                  "termsAndConditions": [
                      "fwef"
                  ],
                  "faq": [
                      {
                          "question": "efewf",
                          "answer": "wef",
                          "_id": "67e59e8c471ed2a1c92d121b"
                      }
                  ],
                  "aboutOrganizer": "",
                  "eventStatus": "Accepting",
                  "status": "Active",
                  "isApproved": true,
                  "deletedAt": null,
                  "createdAt": "2025-03-25T13:16:47.642Z",
                  "updatedAt": "2025-03-27T18:53:00.725Z",
                  "__v": 0
              },
              {
                  "_id": "67e5ba2b6539573e4cc45235",
                  "eventName": "Retweet6666",
                  "eventID": "retweet",
                  "eventTag": [
                      "Musical",
                      "Comedy Show",
                      "Arts & Culture"
                  ],
                  "eventLocation": {
                      "place": "",
                      "latitude": "",
                      "longitude": "",
                      "address": "",
                      "venueNotDecided": true,
                      "_id": "67e59e8c471ed2a1c92d1210"
                  },
                  "eventDate": {
                      "startDate": "2025-03-29T00:00:00.000Z",
                      "endDate": "2025-03-29T00:00:00.000Z",
                      "_id": "67e59e8c471ed2a1c92d1211"
                  },
                  "eventTime": {
                      "startTime": 1743273960,
                      "endTime": 1743284760,
                      "_id": "67e59e8c471ed2a1c92d1212"
                  },
                  "eventDeadline": "2025-03-28T00:00:00.000Z",
                  "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.\n\nIt was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.\n\nhere, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).\n\n\nWhere does it come from?\nContrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of \"de Finibus Bonorum et Malorum\" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, \"Lorem ipsum dolor sit amet..\", comes from a line in section 1.10.32.\n\nThe standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from \"de Finibus Bonorum et Malorum\" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.\n\nWhere can I get some?\nThere are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.\n",
                  "ticketTypes": [
                      {
                          "id": 1,
                          "type": "general",
                          "price": 1000,
                          "quantity": 10,
                          "studentPrice": 0,
                          "offerPrice": 0,
                          "description": "sdf",
                          "_id": "67e59e8c471ed2a1c92d1213"
                      }
                  ],
                  "isOfferProvided": false,
                  "offers": {
                      "studentOffer": 0,
                      "offer": 0,
                      "_id": "67e59e8c471ed2a1c92d1214"
                  },
                  "isExclusivePartner": false,
                  "wristTagsApplicable": false,
                  "tagsDelivery": {
                      "isTagsDelivered": false,
                      "isTagsPickup": false,
                      "_id": "67e59e8c471ed2a1c92d1215"
                  },
                  "featuredImage": "https://thinkuni.s3.ap-south-1.amazonaws.com/6926c365-58f3-4f74-9551-38356922296d.jpg",
                  "thumbnail": "https://thinkuni.s3.ap-south-1.amazonaws.com/37648f19-f6e2-4e74-8734-cb813e472b18.jpg",
                  "gallery": [],
                  "layoutChart": "",
                  "eventVideo": "https://www.youtube.com/watch?v=pkYVOmU3MgA",
                  "languages": [
                      "tamil"
                  ],
                  "isOpenEvent": false,
                  "rules": [
                      {
                          "label": "Kids Friendly",
                          "value": "fsf",
                          "_id": "67e59e8c471ed2a1c92d1216"
                      },
                      {
                          "label": "Pet Friendly",
                          "value": "wfwe",
                          "_id": "67e59e8c471ed2a1c92d1217"
                      },
                      {
                          "label": "Best Suited For Ages",
                          "value": "fegerv",
                          "_id": "67e59e8c471ed2a1c92d1218"
                      },
                      {
                          "label": "Tickets Needed For",
                          "value": "fwrrvfesv",
                          "_id": "67e59e8c471ed2a1c92d1219"
                      },
                      {
                          "label": "Seating Arrangement",
                          "value": "fwrrerge",
                          "_id": "67e59e8c471ed2a1c92d121a"
                      }
                  ],
                  "termsAndConditions": [
                      "fwef"
                  ],
                  "faq": [
                      {
                          "question": "efewf",
                          "answer": "wef",
                          "_id": "67e59e8c471ed2a1c92d121b"
                      }
                  ],
                  "aboutOrganizer": "",
                  "eventStatus": "Accepting",
                  "status": "Active",
                  "isApproved": true,
                  "deletedAt": null,
                  "createdAt": "2025-03-25T13:16:47.642Z",
                  "updatedAt": "2025-03-27T18:53:00.725Z",
                  "__v": 0
              },
              {
                  "_id": "67e2af762c10656746da60ce",
                  "eventName": "Swagat",
                  "eventID": "swagat",
                  "eventTag": [
                      "Music Festival",
                      "DJ Night"
                  ],
                  "eventLocation": {
                      "place": "chennai",
                      "latitude": "13.0266° N",
                      "longitude": "80.2362° E",
                      "address": "no.220, First cross street ,Sundaram Pillai Nagar, Tondiarpet, Chennai-81",
                      "venueNotDecided": false,
                      "_id": "67f94eba65e868bed93d451a"
                  },
                  "eventDate": {
                      "startDate": "2025-04-25T00:00:00.000Z",
                      "endDate": "2025-04-26T00:00:00.000Z",
                      "_id": "67f94eba65e868bed93d451b"
                  },
                  "eventTime": {
                      "startTime": 1745607300,
                      "endTime": 1745610900,
                      "_id": "67f94eba65e868bed93d451c"
                  },
                  "eventDeadline": "2025-04-24T00:00:00.000Z",
                  "description": "fwefewf",
                  "ticketTypes": [
                      {
                          "id": 1,
                          "type": "General",
                          "price": 1000,
                          "quantity": 12,
                          "studentPrice": 800,
                          "offerPrice": 910,
                          "description": "fwefwrf",
                          "_id": "67f94eba65e868bed93d451d"
                      },
                      {
                          "id": 2,
                          "type": "VIP",
                          "price": 1999,
                          "quantity": 12,
                          "studentPrice": 1599.2,
                          "offerPrice": 1819.09,
                          "description": "fwfwf",
                          "_id": "67f94eba65e868bed93d451e"
                      }
                  ],
                  "isOfferProvided": true,
                  "offers": {
                      "studentOffer": 20,
                      "offer": 10,
                      "_id": "67f94eba65e868bed93d451f"
                  },
                  "isExclusivePartner": true,
                  "wristTagsApplicable": true,
                  "tagsDelivery": {
                      "isTagsDelivered": true,
                      "isTagsPickup": true,
                      "_id": "67f94eba65e868bed93d4520"
                  },
                  "featuredImage": "https://thinkuni.s3.ap-south-1.amazonaws.com/0929485d-4e7e-4bec-a910-846c7b23ba9c.jpg",
                  "thumbnail": "https://thinkuni.s3.ap-south-1.amazonaws.com/a80b708a-c493-49d1-a750-be17641beebf.jpg",
                  "gallery": [
                      "https://thinkuni.s3.ap-south-1.amazonaws.com/bf5eb0e3-8d1b-4051-bb7a-3d88b8b3f83b.jpg",
                      "https://thinkuni.s3.ap-south-1.amazonaws.com/d2b88f4c-19df-435f-85c2-e7b7d52a19ae.jpg",
                      "https://thinkuni.s3.ap-south-1.amazonaws.com/9bdde265-c442-421b-973e-6e7bce8861f6.jpg",
                      "https://thinkuni.s3.ap-south-1.amazonaws.com/a54699a6-0434-41b0-8d20-30bfb35f6ed6.jpg",
                      "https://thinkuni.s3.ap-south-1.amazonaws.com/dcd14574-298a-4c13-92a6-cb1d1c81c847.jpg"
                  ],
                  "layoutChart": "https://thinkuni.s3.ap-south-1.amazonaws.com/492d7030-af07-4fa8-8b53-13afa9428751.png",
                  "eventVideo": "https://www.youtube.com/watch?v=pkYVOmU3MgA",
                  "languages": [
                      "tamil",
                      "english"
                  ],
                  "isOpenEvent": true,
                  "rules": [
                      {
                          "label": "Kids Friendly",
                          "value": "adfqef",
                          "_id": "67f94eba65e868bed93d4521"
                      },
                      {
                          "label": "Pet Friendly",
                          "value": "qefewqf",
                          "_id": "67f94eba65e868bed93d4522"
                      },
                      {
                          "label": "Best Suited For Ages",
                          "value": "fegegfe",
                          "_id": "67f94eba65e868bed93d4523"
                      },
                      {
                          "label": "Tickets Needed For",
                          "value": "fegvefgve",
                          "_id": "67f94eba65e868bed93d4524"
                      },
                      {
                          "label": "Seating Arrangement",
                          "value": "fwrfergerf",
                          "_id": "67f94eba65e868bed93d4525"
                      }
                  ],
                  "termsAndConditions": [
                      "dewfewf",
                      "fwefewf",
                      "fwefew"
                  ],
                  "faq": [
                      {
                          "question": "fwefewf",
                          "answer": "fwfwe",
                          "_id": "67f94eba65e868bed93d4526"
                      },
                      {
                          "question": "fwfewf",
                          "answer": "ewfewf",
                          "_id": "67f94eba65e868bed93d4527"
                      }
                  ],
                  "aboutOrganizer": "fwfrwfwr",
                  "eventStatus": "Filling Fast",
                  "status": "Active",
                  "isApproved": true,
                  "deletedAt": null,
                  "createdAt": "2025-03-25T13:28:22.300Z",
                  "updatedAt": "2025-04-11T17:17:46.425Z",
                  "__v": 0
              },
              {
                  "_id": "68033498361a36d445ff6fe9",
                  "createdBy": "67e24487fdd04375c19352df",
                  "eventName": "New Event",
                  "eventID": "checkuser",
                  "eventTag": [
                      "Arts & Culture",
                      "Theatre",
                      "Musical"
                  ],
                  "eventLocation": {
                      "place": "",
                      "latitude": "",
                      "longitude": "",
                      "address": "",
                      "venueNotDecided": true,
                      "_id": "68033498361a36d445ff6fea"
                  },
                  "eventDate": {
                      "startDate": "2025-04-26T00:00:00.000Z",
                      "endDate": "2025-04-26T00:00:00.000Z",
                      "_id": "68033498361a36d445ff6feb"
                  },
                  "eventTime": {
                      "startTime": 1745691780,
                      "endTime": 1745695380,
                      "_id": "68033498361a36d445ff6fec"
                  },
                  "eventDeadline": "2025-04-25T00:00:00.000Z",
                  "description": "ds",
                  "ticketTypes": [
                      {
                          "id": 1,
                          "type": "General",
                          "price": 100,
                          "quantity": 1,
                          "studentPrice": 0,
                          "offerPrice": 0,
                          "description": "e",
                          "_id": "68033498361a36d445ff6fed"
                      }
                  ],
                  "isOfferProvided": false,
                  "offers": {
                      "studentOffer": 0,
                      "offer": 0,
                      "_id": "68033498361a36d445ff6fee"
                  },
                  "isExclusivePartner": false,
                  "wristTagsApplicable": false,
                  "tagsDelivery": {
                      "isTagsDelivered": false,
                      "isTagsPickup": false,
                      "_id": "68033498361a36d445ff6fef"
                  },
                  "featuredImage": "https://thinkuni.s3.ap-south-1.amazonaws.com/d42b487a-64af-4db3-92fb-f0e616053619.png",
                  "thumbnail": "https://thinkuni.s3.ap-south-1.amazonaws.com/bcc434fd-2fdf-438f-a287-64e229deddd6.png",
                  "gallery": [],
                  "layoutChart": "",
                  "eventVideo": "",
                  "languages": [
                      "tamil"
                  ],
                  "isOpenEvent": false,
                  "rules": [
                      {
                          "label": "Kids Friendly",
                          "value": "d",
                          "_id": "68033498361a36d445ff6ff0"
                      },
                      {
                          "label": "Pet Friendly",
                          "value": "ds",
                          "_id": "68033498361a36d445ff6ff1"
                      },
                      {
                          "label": "Best Suited For Ages",
                          "value": "d",
                          "_id": "68033498361a36d445ff6ff2"
                      },
                      {
                          "label": "Tickets Needed For",
                          "value": "sd",
                          "_id": "68033498361a36d445ff6ff3"
                      },
                      {
                          "label": "Seating Arrangement",
                          "value": "ds",
                          "_id": "68033498361a36d445ff6ff4"
                      }
                  ],
                  "termsAndConditions": [
                      "ds"
                  ],
                  "faq": [
                      {
                          "question": "s",
                          "answer": "d",
                          "_id": "68033498361a36d445ff6ff5"
                      }
                  ],
                  "aboutOrganizer": "",
                  "eventStatus": "Accepting",
                  "status": "Active",
                  "isApproved": true,
                  "deletedAt": null,
                  "createdAt": "2025-04-19T05:28:56.088Z",
                  "updatedAt": "2025-04-19T05:28:56.088Z",
                  "__v": 0
              },
              {
                "_id": "67e5ba106539573e4cc45233",
                "eventName": "Retweet555",
                "eventID": "retweet",
                "eventTag": [
                    "Musical",
                    "Comedy Show",
                    "Arts & Culture"
                ],
                "eventLocation": {
                    "place": "",
                    "latitude": "",
                    "longitude": "",
                    "address": "",
                    "venueNotDecided": true,
                    "_id": "67e59e8c471ed2a1c92d1210"
                },
                "eventDate": {
                    "startDate": "2025-03-29T00:00:00.000Z",
                    "endDate": "2025-03-29T00:00:00.000Z",
                    "_id": "67e59e8c471ed2a1c92d1211"
                },
                "eventTime": {
                    "startTime": 1743273960,
                    "endTime": 1743284760,
                    "_id": "67e59e8c471ed2a1c92d1212"
                },
                "eventDeadline": "2025-03-28T00:00:00.000Z",
                "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.\n\nIt was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.\n\nhere, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).\n\n\nWhere does it come from?\nContrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of \"de Finibus Bonorum et Malorum\" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, \"Lorem ipsum dolor sit amet..\", comes from a line in section 1.10.32.\n\nThe standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from \"de Finibus Bonorum et Malorum\" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.\n\nWhere can I get some?\nThere are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.\n",
                "ticketTypes": [
                    {
                        "id": 1,
                        "type": "general",
                        "price": 1000,
                        "quantity": 10,
                        "studentPrice": 0,
                        "offerPrice": 0,
                        "description": "sdf",
                        "_id": "67e59e8c471ed2a1c92d1213"
                    }
                ],
                "isOfferProvided": false,
                "offers": {
                    "studentOffer": 0,
                    "offer": 0,
                    "_id": "67e59e8c471ed2a1c92d1214"
                },
                "isExclusivePartner": false,
                "wristTagsApplicable": false,
                "tagsDelivery": {
                    "isTagsDelivered": false,
                    "isTagsPickup": false,
                    "_id": "67e59e8c471ed2a1c92d1215"
                },
                "featuredImage": "https://thinkuni.s3.ap-south-1.amazonaws.com/6926c365-58f3-4f74-9551-38356922296d.jpg",
                "thumbnail": "https://thinkuni.s3.ap-south-1.amazonaws.com/37648f19-f6e2-4e74-8734-cb813e472b18.jpg",
                "gallery": [],
                "layoutChart": "",
                "eventVideo": "https://www.youtube.com/watch?v=pkYVOmU3MgA",
                "languages": [
                    "tamil"
                ],
                "isOpenEvent": false,
                "rules": [
                    {
                        "label": "Kids Friendly",
                        "value": "fsf",
                        "_id": "67e59e8c471ed2a1c92d1216"
                    },
                    {
                        "label": "Pet Friendly",
                        "value": "wfwe",
                        "_id": "67e59e8c471ed2a1c92d1217"
                    },
                    {
                        "label": "Best Suited For Ages",
                        "value": "fegerv",
                        "_id": "67e59e8c471ed2a1c92d1218"
                    },
                    {
                        "label": "Tickets Needed For",
                        "value": "fwrrvfesv",
                        "_id": "67e59e8c471ed2a1c92d1219"
                    },
                    {
                        "label": "Seating Arrangement",
                        "value": "fwrrerge",
                        "_id": "67e59e8c471ed2a1c92d121a"
                    }
                ],
                "termsAndConditions": [
                    "fwef"
                ],
                "faq": [
                    {
                        "question": "efewf",
                        "answer": "wef",
                        "_id": "67e59e8c471ed2a1c92d121b"
                    }
                ],
                "aboutOrganizer": "",
                "eventStatus": "Accepting",
                "status": "Active",
                "isApproved": true,
                "deletedAt": null,
                "createdAt": "2025-03-25T13:16:47.642Z",
                "updatedAt": "2025-03-27T18:53:00.725Z",
                "__v": 0
            },
    ])
  
    return (
      <section className="mt-6 sm:mt-10 md:mt-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-[anton] uppercase relative ml-14">
               <Film size={24} className="inline-block mr-2"/>Entertainment 
              <span className="block h-1 w-16 bg-[#Fd9800] mt-2"></span>
            </h2>
            
            <Link to="/fashion" className="text-md font-[anton] text-brand hover:underline mr-14">View All</Link>
          </div>
          
          <div className="relative px-8">
            <Slider {...settings}>
              {event.map((event, index) => (
                <EntertaimentProductCard key={index} event={event} />
              ))}
            </Slider>
          </div>
        </div>
      </section>

    )
}