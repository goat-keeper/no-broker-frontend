export const queryKeys = {
  currentUser: ['currentUser'],
  favorites: userId => ['favorites', userId],
  properties: filters => ['properties', filters],
  property: propertyId => ['property', propertyId],
  ownedProperty: (userId, propertyId) => ['ownedProperty', userId, propertyId],
  similarProperties: propertyId => ['similarProperties', propertyId],
  managedProperties: (userId, page, limit) => ['managedProperties', userId, page, limit],
  enquiries: (userId, direction, page) => ['enquiries', userId, direction, page],
};
