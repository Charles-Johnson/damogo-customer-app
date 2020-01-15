declare module 'react-navigation' {
    export const NavigationActions: {
        navigate<U>(options: { routeName: string, params?: U }, key?: number): { type: "Navigation/NAVIGATE"; routeName: string; params?: U; key?: number };
    };
}