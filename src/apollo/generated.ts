export type Maybe<T> = T | null;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  /** DateTime */
  DateTimeUtc: any;
};

export type PickupTime = {
  __typename?: 'PickupTime';
  /** The user can pick up their order starting from this time of the day */
  start: Time;
  /** The user can pick up their order until this time of the day */
  end: Time;
};

export type Neighborhood = {
  __typename?: 'Neighborhood';
  id: Scalars['Int'];
  name: Transliteration;
};

export type ListedImages = {
  __typename?: 'ListedImages';
  /** URL of main JPEG image used */
  main: Scalars['String'];
};


export type Price = {
  __typename?: 'Price';
  original?: Maybe<Scalars['Int']>;
  sale?: Maybe<Scalars['Int']>;
};

export type SharerItemsParameters = {
  onlyBySharerId?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<OrderByChoices>;
};

export type ShareItemInput = {
  /** Required to authorise sharing */
  user: User;
  /** Details of item to share */
  item: ItemToShare;
};

export type Mutations = {
  __typename?: 'Mutations';
  /** This will list an item that a user wants to share */
  shareItemAsUser: ListedItemBySharer;
};


export type MutationsShareItemAsUserArgs = {
  input: ShareItemInput;
};

export enum StoreCategory {
  Grocery = 'GROCERY',
  Restaurant = 'RESTAURANT',
  Bakery = 'BAKERY',
  CoffeeShop = 'COFFEE_SHOP',
  Sharer = 'SHARER'
}

export type Location = {
  __typename?: 'Location';
  /** between -90 and +90 */
  latitude: Scalars['Float'];
  /** between -180 and +180 */
  longitude: Scalars['Float'];
};

export type StoreImages = {
  __typename?: 'StoreImages';
  logo?: Maybe<Scalars['String']>;
  background?: Maybe<Scalars['String']>;
};

export enum OrderByChoices {
  Latest = 'LATEST'
}

export type Time = {
  __typename?: 'Time';
  hour: Scalars['Int'];
  minute: Scalars['Int'];
};

/** A store registered with DamoGO that is managed through the Partner app */
export type Store = {
  __typename?: 'Store';
  /** Uniquely identifies a store that has registered with DamoGO */
  id: Scalars['Int'];
  /** Transliterations of the store name as displayed in the User app based on the user's locale */
  name: Transliteration;
  /** Used to filter stores displayed in the User app and apply different policies */
  category: StoreCategory;
  /** The geographical location of the store */
  location: Location;
  /** Different images of the store shown in the User app */
  images: StoreImages;
  /**
   * The days when the store is open and therefore when users can pick up orders.
   * e.g. open_days = [true, false, true, true, true, false, true] means the store
   * is closed on Monday (open_days[1] == false) and Friday (open_days[5] == false)
   */
  openDays: Array<Scalars['Boolean']>;
  /**
   * Refers to the country that the store is located in.
   * Details of the country can be found from the countries root query
   */
  countryId: Scalars['Int'];
  country: Country;
  /** The unique identifiers of the neighborhoods that the store is located in */
  neighborhoodIds: Array<Scalars['Int']>;
  /**
   * The number of users who have ❤️ the store and therefore will receive push notifications
   * when the store uploads new offers
   */
  favoriteCount: Scalars['Int'];
  /**
   * Statistics for the store's offers that are available to reserve or purchase.
   * If no offers are available from this store, then this field is null
   */
  unsoldOfferStats?: Maybe<OfferStats>;
};

export type Country = {
  __typename?: 'Country';
  id: Scalars['Int'];
  cca2: Cca2;
  pilot: Scalars['Boolean'];
};

export type Transliteration = {
  __typename?: 'Transliteration';
  latin?: Maybe<Scalars['String']>;
  korean?: Maybe<Scalars['String']>;
};

export type AppVersion = {
  major: Scalars['Int'];
  minor: Scalars['Int'];
  patch: Scalars['Int'];
};

export type Root = {
  __typename?: 'Root';
  /** Fetch all available stores based on the parameters */
  stores: Array<Store>;
  /** Fetch information for all neighborhoods */
  neighborhoods: Array<Neighborhood>;
  countries: Array<Country>;
  sharerItems: Array<ListedItemBySharer>;
};


export type RootStoresArgs = {
  parameters: StoresParameters;
};


export type RootSharerItemsArgs = {
  parameters?: Maybe<SharerItemsParameters>;
};

export type StoresParameters = {
  /** The User app may not display some stores based on the app version */
  appVersion: AppVersion;
};

export type OfferStats = {
  __typename?: 'OfferStats';
  /**
   * The price of the offer with maximum original price amongst
   * offers with the minimum sale price
   */
  cheapestPrice: Price;
  /** Total number of units of available offers */
  count: Scalars['Int'];
  /** The earliest start time and latest end time amongst the avaialble offers */
  pickupTimeRange: PickupTime;
};

export type ImagesInput = {
  /** URL of main JPEG image used */
  main: Scalars['String'];
};

export type User = {
  /** This should be a valid session token of a logged in user */
  sessionToken: Scalars['String'];
};

export type ItemToShare = {
  /** A short phrase to tell what the item is. */
  title: Scalars['String'];
  /** A detailed description of the item */
  description: Scalars['String'];
  /**
   * Instructions on when and where to pick up the item.
   * Chat is used to confirm details or arrange a mutually convenient
   * arrangement
   */
  pickupInfo: Scalars['String'];
  /** Images used to display the item */
  images: ImagesInput;
};

export enum Cca2 {
  Kr = 'KR',
  Id = 'ID'
}

export type ListedItemBySharer = {
  __typename?: 'ListedItemBySharer';
  /** A short phrase to tell what the item is. */
  title: Scalars['String'];
  /** A detailed description of the item */
  description: Scalars['String'];
  /**
   * Instructions on when and where to pick up the item.
   * Chat is used to confirm details or arrange a mutually convenient
   * arrangement
   */
  pickupInfo: Scalars['String'];
  /** Images used to display the item */
  images: ListedImages;
  /** Uniquely identifies the item */
  itemId: Scalars['Int'];
  /** The sharer's user id */
  sharerId: Scalars['Int'];
  /** The timestamp of when the item was first listed */
  createdTimestamp: Scalars['DateTimeUtc'];
};
