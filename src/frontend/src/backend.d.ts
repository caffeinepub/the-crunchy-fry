import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    name: string;
    price: bigint;
}
export interface MenuCategory {
    categoryName: string;
    items: Array<MenuItem>;
}
export interface RestaurantInfo {
    name: string;
    menuCategories: Array<MenuCategory>;
    phoneNumber: string;
    location: string;
    ramadanSpecials: Array<string>;
}
export interface backendInterface {
    getRestaurantInfo(): Promise<RestaurantInfo>;
}
