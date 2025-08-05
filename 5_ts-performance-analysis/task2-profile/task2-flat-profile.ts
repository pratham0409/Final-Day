type FlatUserProfile = {
    firstName: string;
    lastName: string;
    age: number;
    street: string;
    city: string;
    zipCode: string;
    email: string;
    phone: string;
    company: string;
    position: string;
    startDate: Date;
    endDate: Date;
};

const flatUser: FlatUserProfile = {
    firstName: "Pratham",
    lastName: "Agarwal",
    age: 22,
    street: "IIT Madras Rd",
    city: "Chennai",
    zipCode: "600036",
    email: "pratham@lpipl.com",
    phone: "9475947915",
    company: "Laser Power & Infra Pvt Ltd",
    position: "Data Analyst",
    startDate: new Date("2024-05-01"),
    endDate: new Date("2024-07-30")
};
