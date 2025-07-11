import { gql, request } from 'graphql-request';

const MASTER_URL = "https://ap-south-1.cdn.hygraph.com/content/cm7ynt1l009ki07w70rpkfsch/master";
const API_TOKEN = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImdjbXMtbWFpbi1wcm9kdWN0aW9uIn0.eyJ2ZXJzaW9uIjozLCJpYXQiOjE3NDE0MTQ4MjMsImF1ZCI6WyJodHRwczovL2FwaS1hcC1zb3V0aC0xLmh5Z3JhcGguY29tL3YyL2NtN3ludDFsMDA5a2kwN3c3MHJwa2ZzY2gvbWFzdGVyIiwibWFuYWdlbWVudC1uZXh0LmdyYXBoY21zLmNvbSJdLCJpc3MiOiJodHRwczovL21hbmFnZW1lbnQtYXAtc291dGgtMS5oeWdyYXBoLmNvbS8iLCJzdWIiOiJmZWI0ODU0OS1kMTRhLTRlZWItYjNlNy0wZGY5Mjk5MDIxMTgiLCJqdGkiOiJjbTd6dGY5NDUwOTc5MDdvM2VueTY4N3F4In0.G59SRgt5CJ2zRc1O0Uca5u3zdxOpoSGhYWuORDDvN6U59tVg8jJJHYFW3WRTQ6a1taduyj5hopPCd_AtmhJkMCU5p0UZjtQSmDOmmJeZTWek88pxAG0gSXQI3LGG59ypbYU60517p8y003i6hncaJmJq2PtO9P01YLIH7YftxnsPt0182KLry6PTd8l-PylSwS2Q96s8DpnTUy8X73exGXVSumEs_uCddnWuK6T1VOrMbM1MvhI4I1qTbSPfjAVyGVEZsSoaAjlWTZTX1NLRwrrvLZrhfZERDY6O-zecPAKZ575WHfUNhXAXqIgt1ArHEnZPLaj4CxZiAd8-GGeGFfKrPuJXn2LjC8W2ADywNl5U8b_tL64BRKUXhJzLlp79irgFLw4oRmYIgth6ipmxKTUueY8iYM4f_tee-xddUN19yY7mkmQ4r8zqscR6lPtHg1739YlO83G2P38sdVGj3l2uN608obuljVE-BNyWRq1z3BuA8H90WuKXMvpVqgqGslp-xmBqrMBvrB3dMMaB6Iz3lBGTxyXBmRbvO8VvgOM3Q6QJaosVxhwvU942IFjXybBG0tiu47fLnfRrXizvgd5_Ygakt3_I9HTsweYMIm8RthZHN1w0YgjnkYHHKRJTv44KuGQzaPoEk6TrhrHqZckN3WAOIvjsSjZiyD9MGdU";  // Replace with your actual token
const API_CAN="eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImdjbXMtbWFpbi1wcm9kdWN0aW9uIn0.eyJ2ZXJzaW9uIjozLCJpYXQiOjE3NDE4ODEzODQsImF1ZCI6WyJodHRwczovL2FwaS1hcC1zb3V0aC0xLmh5Z3JhcGguY29tL3YyL2NtN3ludDFsMDA5a2kwN3c3MHJwa2ZzY2gvbWFzdGVyIiwibWFuYWdlbWVudC1uZXh0LmdyYXBoY21zLmNvbSJdLCJpc3MiOiJodHRwczovL21hbmFnZW1lbnQtYXAtc291dGgtMS5oeWdyYXBoLmNvbS8iLCJzdWIiOiI4NzZmZjBlOC1mYmJmLTQ0YTctYjNiOC0yMzc5ODU4ODQ0ZTkiLCJqdGkiOiJjbTg3ajdhMTEwbHppMDhvYTNkMmozNnVsIn0.HM2rbCfPcSqrN1gxNCQMnqzRi-eEsFmBxseRt_TlJoA3DLud0pbIpjhQavfmNtefwTDWN_fSYxZJeou2ruIqWgYZqRdng02G28lsRFD79DtqRPijwjzM4wkDKdQNg1H0ZLM6Koc8MkxD3U4T6vp0Vum3fTnm7-7jk2UREzKVKec8-VNvkamiFoflYgvQN03e9VTFJYosiVVT_7_CYzimcTPNruEhE5lRwqbJW3-r7nqkRRVj6LGUZNtX3HQwrz20AJacFijCuALHMpBrNaBt-WNbjsb1EBzTE_4OU_zv3A52szb6roK0TGXFHgr8GRWm048cNpAfmS1gX9UN_dov_bWYGN0PWG-DCDCKZCsnZeqJSv4Mv2o9R1wjpVE-7NgLqy3qPSru1JKnF2lqkIHGGHPtDdMgeop3YknrKVWSC_inVit3DW2o2o-CFNB5NxPO3ssck-QjAaFclTzG7DgoWwnz4ZcI3Gf2tMgFYfoNV_cW7Aycng4yRp9vlkYoijdhNJctdcHZNJlOfRzsrKUSaj4KtR7T30VBjjRa9Ug0feLB_2azmVQr2JT6b30uP1CK-TdmID8_DRnTxzMsDpAIvQiTWKFH8PxdCYwQwDdPmoWUdGw4WWSoeiE8lkvPf_VCAv5wT06XNpDQO0R3SPBLfDG6m5UFfCIZHW12PSod9kA"
const API_MUTATION="eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImdjbXMtbWFpbi1wcm9kdWN0aW9uIn0.eyJ2ZXJzaW9uIjozLCJpYXQiOjE3NDE3MjE4MTQsImF1ZCI6WyJodHRwczovL2FwaS1hcC1zb3V0aC0xLmh5Z3JhcGguY29tL3YyL2NtN3ludDFsMDA5a2kwN3c3MHJwa2ZzY2gvbWFzdGVyIiwibWFuYWdlbWVudC1uZXh0LmdyYXBoY21zLmNvbSJdLCJpc3MiOiJodHRwczovL21hbmFnZW1lbnQtYXAtc291dGgtMS5oeWdyYXBoLmNvbS8iLCJzdWIiOiJhZjEzOGQwZC1lM2E0LTQ5NjEtYjg1MS05ZjhjZjZlZjEwMmQiLCJqdGkiOiJjbTg0dzc1NXowYnh5MDdwaWFpYmoyazZ3In0.SmgjEV0zI89rPTlYVKbjxZ7O806GX_KUbviireDqfELt6XyLuOm3foBR6PPYV2nxe5pHHnReocevkQkTymz-NLpjvSDaUs4z4hK5f9KHrlMVpDOLSAFF0SToK7WqgorMwvJHGjJv9AsPa8Z-rlzxlx-hVF63Xg39ikuAzwLac0Zax58tm2B37frwd5t3cIBoMGbwguvXzomZP47Olk9uPkaGjtBjFcGraH51sIE91GZhuKqWSvZT7jNiMP2PrukY5uo-2dCGxqYr0jJ2OzEszlNOI8eQ_oIdrgG6kUJj0hf76Naqfeoni3ryw5lWkHRXUnrBPwBhLNrANCtVweQS_P9oc71w7PloFA39G10PbY2FMrWULk07KhMNUygZsjEpfqhYPYihOeZFf9i4WvS24OHN7zkw1L4zX-DNAPfEdw0-GTmH-J8Z3vZ0npvyl_IL8mkzNZhulflRxpu0LeghDZC4UzgtNQVgg5Fn3QMtRIdjVOcN_nZMoiRe8S_aCrCHvqfELege5uQ66BJ2GvCP3m6gxD1RRwwlkJiBGqmGm_FefHLnfRLnYiqKcgdjliVhnU6f1bkpEmR98jeiQ9LHbt9Ow-KSrZiRj73MzUQ3y60kOVfs5hXo3rqxxs_LrMXVyhcd1xY5-R9xxCSxlFNN_je3wqm908wK4HAfG0fUtl8"
const GetSlider = async () => {
    const query = gql`
      query GetSlide {
  sliders {
    id
    name
    image {
      url
    }
  }
}
    `;

    try {
        const headers = {
            Authorization: `Bearer ${API_TOKEN}`, 
        };
        const result = await request(MASTER_URL, query, {}, headers);
        return result;
    } catch (error) {
        console.error("Error fetching slider data:", error);
        return null;
    }
};

const GetCategory=async()=>{
  const query = gql`
  query GetCategory {
  categories {
    id
    name
    image {
      url
    }
  }
}
`;
try {
  const headers = {
      Authorization: `Bearer ${API_TOKEN}`, 
  };
  const result = await request(MASTER_URL, query, {}, headers);
  return result;
} catch (error) {
  console.error("Error fetching slider data:", error);
  return null;
}


}
const GetNearEvstation=async()=>{
  const query = gql`
  query GetEvstation  {
  evstations (where: {city: "Davangere"}) {
    id
    name
    address
    city
    connections
    location {
      latitude
      longitude
    }
    image {
      url
    }
    connector {
      connector1
    }
      category {
      name
    }
    about
     ameitie {
      name
      image {
        url
      }
    }
  }
}
`;
try {
  const headers = {
      Authorization: `Bearer ${API_TOKEN}`, 
  };
  const result = await request(MASTER_URL, query, {}, headers);
  return result;
} catch (error) {
  console.error("Error fetching slider data:", error);
  return null;
}
}
const GetEvstationByCategory=async(category)=>{
  const query = gql`
  query GetEvstationByCategory {
  evstations(where: {category_some: {name_in: "`+category+`"}}) {
    id
    name
    address
    city
    connections
    location {
      latitude
      longitude
    }
    image {
      url
    }
      connector {
      connector1
    }
    category {
      name
    }
    about
     ameitie {
      name
      image {
        url
      }
    }
  }
}
`;
try {
  const headers = {
      Authorization: `Bearer ${API_TOKEN}`, 
  };
  const result = await request(MASTER_URL, query, {}, headers);
  return result;
} catch (error) {
  console.error("Error fetching slider data:", error);
  return null;
}
}
const createBooking = async (data) => {
  const query = gql`
    mutation createBooking($data: BookingCreateInput!) {
      createBooking(data: $data) {
        id
      }
      publishManyBookingsConnection {
        aggregate {
          count
        }
      }
      publishManyEvstationsConnection {
        aggregate {
          count
        }
      }
    }
  `;

  // Properly format input variables
  const variables = {
    data: {
      bookStatus: "booked",
      evstation: { connect: { id: data.evstationid } },
      date: data.date,
      time: data.time,
      connector: data.connector,
      charging:data.charging,
      vehicle: data.vehicle,
      payment: data.payment,
      totalprice:data.price,
      useremail: data.useremail,
      username: data.username,
    },
  };

  try {
    const headers = {
      Authorization: `Bearer ${API_MUTATION}`,
      'Content-Type': 'application/json',
    };

    const result = await request(MASTER_URL, query, variables, headers);
    return result;
  } catch (error) {
    console.error("Error creating booking:", error?.response?.errors || error);
    return null;
  }
};
const GetUserBookings=async(useremail)=>{
  const query = gql`
 query GetUserBooking {
  bookings(orderBy: updatedAt_DESC, where: {useremail: "`+useremail+`"}) {
    date
    id
    time
    totalprice
    useremail
    username
    bookStatus
    evstation {
      name
      address
      id
      image {
        url
      }
    }
    charging
    payment
  }
}
`;
try {
  const headers = {
      Authorization: `Bearer ${API_TOKEN}`, 
  };
  const result = await request(MASTER_URL, query, {}, headers);
  return result;
} catch (error) {
  console.error("Error fetching slider data:", error);
  return null;
}
}


export default {
    GetSlider,
    GetCategory,
    GetNearEvstation,
    GetEvstationByCategory,
    createBooking,
    GetUserBookings,
    
}
