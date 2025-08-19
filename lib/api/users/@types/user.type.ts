// Gender types
export type Gender = "male" | "female";

// Name types
export type NameTitle = "Mr" | "Mrs" | "Ms" | "Miss" | "Dr" | "Prof";

export type UserName = {
  title: NameTitle;
  first: string;
  last: string;
};

// Location types
export type Street = {
  number: number;
  name: string;
};

export type Coordinates = {
  latitude: string;
  longitude: string;
};

export type Timezone = {
  offset: string;
  description: string;
};

export type UserLocation = {
  street: Street;
  city: string;
  state: string;
  country: string;
  postcode: string;
  coordinates: Coordinates;
  timezone: Timezone;
};

// Authentication types
export type UserLogin = {
  uuid: string;
  username: string;
  password: string;
  salt: string;
  md5: string;
  sha1: string;
  sha256: string;
};

// Date types
export type DateOfBirth = {
  date: string; // ISO date string
  age: number;
};

export type RegistrationDate = {
  date: string; // ISO date string
  age: number;
};

// ID types
export type UserId = {
  name: string;
  value: string;
};

// Picture types
export type UserPicture = {
  large: string;
  medium: string;
  thumbnail: string;
};

// Nationality type
export type Nationality = string; // Could be expanded to specific country codes

// Main User type
export type UserType = {
  gender: Gender;
  name: UserName;
  location: UserLocation;
  email: string;
  login: UserLogin;
  dob: DateOfBirth;
  registered: RegistrationDate;
  phone: string;
  cell: string;
  id: UserId;
  picture: UserPicture;
  nat: Nationality;
};
