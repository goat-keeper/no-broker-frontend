export const queryKeys = {
  currentUser: ['currentUser'],
  favorites: userId => ['favorites', userId],
  managedProperties: userId => ['managedProperties', userId],
};
