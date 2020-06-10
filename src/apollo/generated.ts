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

export type Offer = {
  __typename?: 'Offer';
  storeId: Scalars['Int'];
  productId: Scalars['Int'];
  price: Price;
  count: Scalars['Int'];
  image?: Maybe<Scalars['String']>;
  pickupTime: PickupTime;
  name?: Maybe<Scalars['String']>;
  unit?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
};

export type ListedImages = {
  __typename?: 'ListedImages';
  /** URL of main JPEG image used */
  main: Scalars['String'];
};


export type Price = {
  __typename?: 'Price';
  /** The full price that the item was sold at before being uploaded to DamoGO */
  original?: Maybe<Scalars['Int']>;
  /** The price that a DamoGO user can pay for the offer */
  sale: Scalars['Int'];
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
  removeSharersItem: Scalars['Boolean'];
  updateSharersItem: ListedItemBySharer;
};


export type MutationsShareItemAsUserArgs = {
  input: ShareItemInput;
};


export type MutationsRemoveSharersItemArgs = {
  input: RemoveSharersItemInput;
};


export type MutationsUpdateSharersItemArgs = {
  input: UpdateSharersItemInput;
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

export type ItemToUpdate = {
  title?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  pickupInfo?: Maybe<Scalars['String']>;
  images?: Maybe<ImagesToUpdate>;
};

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
   * or a Store's country field
   */
  countryId: Scalars['Int'];
  postalAddress?: Maybe<Scalars['String']>;
  phoneNumber?: Maybe<Scalars['String']>;
  websiteOrSnsUrl?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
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
  /** Lists the individual offers available to order */
  unsoldOffers: Array<Offer>;
  /**
   * Lists the individual offers that would have been available to order if someone
   * hadn't already purchased or picked them up
   */
  soldoutOffers: Array<Offer>;
  /**
   * Lists the individual offers that are currently reserved but may become available
   * again
   */
  reservedOffers: Array<Offer>;
};

export type Country = {
  __typename?: 'Country';
  /** Uniquely identifies the country */
  id: Scalars['Int'];
  /** 2-letter abbreviation for the country (ISO 3166-1 alpha-2) */
  cca2: Cca2;
  /**
   * If true, the stores located in this country use our reservation system
   * and handle payment when customers pickup.
   * If false, the stores located in this country get paid through our
   * payment system and only have to mark when items get picked up.
   */
  pilot: Scalars['Boolean'];
};

export type Transliteration = {
  __typename?: 'Transliteration';
  /** Spelt using latin characters */
  latin?: Maybe<Scalars['String']>;
  /** Spelt using korean characters */
  korean?: Maybe<Scalars['String']>;
};

export type UpdateSharersItemInput = {
  user: User;
  item: ItemToUpdate;
  itemId: Scalars['Int'];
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
  store: Store;
  /** Fetch information for all neighborhoods */
  neighborhoods: Array<Neighborhood>;
  countries: Array<Country>;
  sharerItems: Array<ListedItemBySharer>;
};


export type RootStoresArgs = {
  parameters: StoresParameters;
};


export type RootStoreArgs = {
  id: Scalars['Int'];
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

export type ImagesToUpdate = {
  main?: Maybe<Scalars['String']>;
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
  /** Uniquely identifies the item */
  id: Scalars['Int'];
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
  /** The sharer's user id */
  sharerId: Scalars['Int'];
  /** The timestamp of when the item was first listed */
  createdTimestamp: Scalars['DateTimeUtc'];
};

export type RemoveSharersItemInput = {
  user: User;
  itemId: Scalars['Int'];
};
