export type AdvertisementType = {
    image: string;
    type: string;
    description: string;
    size: number;
    number_of_rooms: number;
    number_of_bathrooms: number;
    number_of_garages: number;
    total_value: number;
    rental_value: number;
    condo_value: number;
    address: string;
    latitude: number;
    longitude: number;
    taxes: number;
    are_Pets_Allowed: boolean;
    is_Furnished: boolean;
    is_Near_Subway: boolean;
    floor: number;
    is_Rent: boolean;
    is_Sale: boolean;
}