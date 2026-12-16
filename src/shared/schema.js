export const meta = {
  "name": "MealBridge",
  "tagline": "Get surplus food to people before it spoils.",
  "singular": "donation",
  "plural": "Donations",
  "fields": [
    {
      "key": "food",
      "label": "Food",
      "type": "text"
    },
    {
      "key": "donor",
      "label": "Donor",
      "type": "text"
    },
    {
      "key": "servings",
      "label": "Servings",
      "type": "number"
    },
    {
      "key": "expires",
      "label": "Use by",
      "type": "date"
    },
    {
      "key": "status",
      "label": "Status",
      "type": "choice",
      "options": [
        "available",
        "claimed",
        "delivered"
      ]
    }
  ]
};
