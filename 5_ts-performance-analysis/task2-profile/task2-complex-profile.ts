type Address = {
    street: string;
    city: string;
    zipCode: string;
};

type Contact = {
    email: string;
    phone: string;
};

type EmploymentHistory = {
    company: string;
    position: string;
    duration: {
        startDate: Date;
        endDate: Date;
    };
};

type UserProfile = {
    name: {
        firstName: string;
        lastName: string;
    };
    age: number;
    address: Address;
    contact: Contact;
    employment: EmploymentHistory[];
};

const user: UserProfile = {
    name: { firstName: "Pratham", lastName: "Agarwal" },
    age: 22,
    address: {
        street: "IIT Madras Rd",
        city: "Chennai",
        zipCode: "600036"
    },
    contact: {
        email: "pratham@example.com",
        phone: "9876543210"
    },
    employment: [
        {
            company: "Laser Power & Infra",
            position: "Intern",
            duration: {
                startDate: new Date("2024-05-01"),
                endDate: new Date("2024-07-30")
            }
        }
    ]
};
