import {APIData} from './utils'

export class Profile extends APIData {
  readonly name: string | null
  readonly user_id: number
  readonly email: string | null
  readonly phone: string | null
  readonly image_path: string | null
  readonly notification_enable: boolean
  constructor(
    test: boolean,
    obj: {[s: string]: any},
    firebase_user: {
      displayName: string | null
      email: string | null
      phoneNumber: string | null
    } | null
  ) {
    super(test)
    this.user_id = this.typeCheck<number>(
      obj,
      'user_id',
      uid => typeof uid === 'number'
    )
    this.email =
      (firebase_user && firebase_user.email) ||
      // Backend could return 'null' as a string because the db column is NOT NULL
      // so need this hacky check
      (email => (email === 'null' ? null : email))(
        this.typeCheckNullableString(obj, 'email')
      )
    this.phone =
      (firebase_user && firebase_user.phoneNumber) ||
      this.typeCheckNullableString(obj, 'phone')
    this.name =
      (firebase_user && firebase_user.displayName) ||
      this.typeCheckNullableString(obj, 'name')
    this.image_path = this.typeCheckNullableString(obj, 'image_path')
    this.notification_enable =
      this.typeCheck<0 | 1>(
        obj,
        'notification_enable',
        ne => ne === 0 || ne === 1
      ) === 1
  }
}
