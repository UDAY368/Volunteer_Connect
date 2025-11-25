
export const ONBOARDING_MOCK_DATA = {
  "locations": {
    "countries": [
      {
        "name": "India",
        "states": [
          {
            "name": "Telangana",
            "districts": [
              {
                "name": "Hyderabad",
                "cities": ["Gachibowli", "Jubilee Hills", "Secunderabad", "Kukatpally"]
              },
              {
                "name": "Ranga Reddy",
                "cities": ["Shamshabad", "Moinabad", "Chevella"]
              }
            ]
          },
          {
            "name": "Karnataka",
            "districts": [
              {
                "name": "Bangalore Urban",
                "cities": ["Indiranagar", "Koramangala", "Whitefield", "Jayanagar"]
              },
              {
                "name": "Mysore",
                "cities": ["Mysore City", "Nanjangud"]
              }
            ]
          }
        ]
      },
      {
        "name": "USA",
        "states": [
          {
            "name": "California",
            "districts": [
              {
                "name": "San Francisco County",
                "cities": ["San Francisco"]
              },
              {
                "name": "Santa Clara County",
                "cities": ["San Jose", "Palo Alto", "Mountain View"]
              }
            ]
          }
        ]
      }
    ]
  },
  "languages": [
    "English", "Hindi", "Telugu", "Tamil", "Kannada", "Spanish", "French", "German"
  ],
  "defaultAiSuggestions": [
    {
      "id": "ai-task-1",
      "title": "Community Translation Lead",
      "description": "Based on your fluency in English and Telugu, assist in translating the monthly spiritual newsletter.",
      "estimatedHours": 3,
      "matchScore": 95,
      "tags": ["Translation", "Remote"]
    },
    {
      "id": "ai-task-2",
      "title": "Weekend Event Coordinator",
      "description": "Since you are available on weekends in Hyderabad, help manage the registration desk for the Sunday satsang.",
      "estimatedHours": 4,
      "matchScore": 88,
      "tags": ["Event Support", "On-site"]
    },
    {
      "id": "ai-task-3",
      "title": "Digital Content Creator",
      "description": "Utilize your design skills to create engaging Instagram stories for our upcoming youth workshop.",
      "estimatedHours": 2,
      "matchScore": 82,
      "tags": ["Social Media", "Remote"]
    }
  ],
  "badges": {
    "firstSteps": {
      "id": "badge-first-steps",
      "title": "First Steps",
      "description": "Profile completed! You are ready to start your seva journey.",
      "imageUrl": "https://picsum.photos/100/100?random=badge1"
    }
  }
};
