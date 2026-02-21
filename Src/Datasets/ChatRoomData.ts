import Images from '../Styles/Images';

const CHAT_ROOM_DATA = [
  {
    id: `1`,
    message: `Hi there,`,
    userFullname: "Gwen Stacy",
    my_message: false,
    messageImage: null,
    createdAt: "09:25",
  },
  {
    id: `2`,
    message: `Hi! i saw you like me`,
    userFullname: "Sezer",
    my_message: true,
    messageImage: null,
    createdAt: "09:25",
  },
  {
    id: `3`,
    message: `Lorem ipsum dolor sit amet, consectetur .`,
    userFullname: "Gwen Stacy",
    my_message: false,
    messageImage: null,
    createdAt: "09:40",
  },
  {
    id: `4`,
    message: `Habitasse pulvinar vitae aliquet at ornare.`,
    userFullname: "Gwen Stacy",
    my_message: true,
    messageImage: Images.eventPic1,
    createdAt: "09:50",
  },
]

export default CHAT_ROOM_DATA;