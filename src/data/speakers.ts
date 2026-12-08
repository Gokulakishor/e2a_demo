export interface Speaker {
  id: string;
  name: string;
  designation: string;
  affiliation: string;
  image: string;
  bio: string;
  type: string;
}

export const speakersData: Speaker[] = [
  {
    id: "1",
    name: "Dr. Ahmed Chemori",
    designation: "Head of RSM Team",
    affiliation: "LIRMM, CNRS / University of Montpellier, France",
    image: "/speaker/Dr.Ahmed Chemori.jpg",
    bio: "...",
    type: "Keynote",
  },
  {
    id: "2",
    name: "Prof. Xiaozhi Gao",
    designation: "Professor",
    affiliation:
      "School of Computing, Faculty of Science, Forestry and Technology",
    image: "/speaker/Prof.Xiaozhi Gao.jpg",
    bio: "...",
    type: "Keynote",
  },
  {
    id: "3",
    name: "Dr. Jayasree Chakraborty",
    designation: "Assistant Attending",
    affiliation: "Memorial Sloan Kettering Cancer Center",
    image: "/speaker/Dr.Jayasree Chakraborty.jpg",
    bio: "...",
    type: "Keynote",
  },
  {
    id: "4",
    name: "Dr. Priyanka Jain",
    designation:
      "Scientist 'F' & Head,\nNeurocognitive AI Group,\nAssociate Director",
    affiliation:
      "Centre for Development of Advanced Computing (CDAC), New Delhi",
    image: "/speaker/priyanka-jain.jpg",
    bio: "...",
    type: "Keynote",
  },
  {
  id: "5",
  name: "Prof. Sérgio Duarte Correia",
  designation:
    "Professor ",
  affiliation:
    "Portalegre Polytechnic University, Portugal",
  image: "/speaker/sergio-duarte-correia.jpg",
  bio:
    "Prof. Sérgio Duarte Correia received his Ph.D. in Electrical and Computer Engineering from the University of Coimbra, Portugal, in 2020. He is a Professor at Portalegre Polytechnic University, where he heads the Laboratory for Electronics and Instrumentation (LEI). His research interests include Embedded Artificial Intelligence, Soft Computing, Embedded Systems, and Computer Architecture.",
  type: "Keynote",
},
  {
    id: "6",
    name: "Dr.Mayur Prakash Bonkile",
    designation:
      " Assistant Professor",
    affiliation:
      "Energy Science and Engineering,                               \nIIT Kharagpur",
    image: "/speaker/Dr-Mayur-Prakash-Bonkile.jpg",
    bio: "...",
    type: "Keynote",
  },
  {
    id: "7",
    name: "Dr. Avishek Adhikary",
    designation:
      " Assistant Professor",
    affiliation:
      "Electrical Engineering and Computer Science,\nIIT Bhilai",
    image: "/speaker/Dr-Avishek-Adhikary.jpg",
    bio: "...",
    type: "Keynote",
  },
];