import Analytics from 'appcenter-analytics';

export class APIData {
    test: boolean;
    constructor(test: boolean) {
        this.test = test;
    }
    typeCheck<T>(obj: { [s: string]: any }, key: string, condition: (value: any) => boolean): T {
        if (condition(obj[key])) {
            return obj[key];
        } else {
            const kind = "APIData type warning";
            const className = this.constructor.name;
            const value = JSON.stringify(obj[key]);
            const instance = JSON.stringify(obj);
            const info = { className, key, value, instance };
            if (this.test) {
                throw new TypeError(kind + " " + JSON.stringify(info));
            } else {
                Analytics.trackEvent(kind, info);
                return obj[key];
            }
        }
    }
}

export function arrayCheck<T>(obj: { [s: string]: any }, condition: (element: any) => boolean, test: boolean): T[] {
    if (Array.isArray(obj)) {
        return obj.map((element) => {
            if (condition(element)) {
                return element;
            } else {
                const kind = "Array element is not the expected type. ";
                if (test) {
                    throw new TypeError(kind + "Element: " + JSON.stringify(element) + ". Array: " + JSON.stringify(obj));
                } else {
                    Analytics.trackEvent(kind, { element: JSON.stringify(element), array: JSON.stringify(obj) });
                }
            }
        });
    } else {
        const problem = "Object is not an Array. Object: " + JSON.stringify(obj);
        if (test) {
            throw new TypeError(problem);
        } else {
            Analytics.trackEvent("Not an Array type warning", { problem });
            return obj as T[];
        }
    }
}

export type PositiveInteger = number & { __positive_integer: void };
