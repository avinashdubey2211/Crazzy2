// import React, { useRef, useEffect } from "react";

// const product_deatils = [
//   {
//     id: 3832,
//     Meta_Title: "",
//     Meta_Description: "",
//     Meta_Keyword: "",
//     bar_code: "2840572689683",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/barcode_images/barcode_unique_no_cOxMW3z.png",
//     title: "Xiaomi Smart TV A Series",
//     HSN: "85171300",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 10.0,
//     mrp: 35999.0,
//     price: 23999.0,
//     discount_percent: 33.33,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/8bc1ed3d807e0ca02dc8822b7130fc59600x60085.webp",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "xiaomi-smart-tv-a-series",
//     lastedit_date: "2024-06-26T19:24:26.704442",
//     overview: "",
//     videos: "",
//     description:
//       "With the Xiaomi TV, your living room becomes a gateway to an entertainment paradise. Indulge in breathtaking visuals, captivating sound, and an array of content that suits your preferences perfectly. Whether you're a movie enthusiast, a sports fanatic, or a binge-watching connoisseur, this TV caters to your every need.",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 204,
//     sub_sub_category: null,
//     brand_name: 219,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "23999.0",
//     variant_id: "7097",
//     variant_name:
//       "Xiaomi A series 108 cm (43 inch) Full HD LED Smart Google TV 2023 Edition with FHD | Dolby Audio | DTS : HD | DTS Virtual : X | Vivid Picture Engine",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/b031d78e4c19876c45c0433541510897600x60085.webp",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3831,
//     Meta_Title: "",
//     Meta_Description: "",
//     Meta_Keyword: "",
//     bar_code: "4265063303648",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/barcode_images/barcode_unique_no_kKpyB9q.png",
//     title: "Xiaomi Smart TV X Series",
//     HSN: "85287217",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 10.0,
//     mrp: 44999.0,
//     price: 32999.0,
//     discount_percent: 26.67,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/0ed7fd8f25c19377476cdc51b464e35d600x60085.webp",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "xiaomi-smart-tv-x-series",
//     lastedit_date: "2024-07-05T13:32:24.306197",
//     overview: "",
//     videos: "",
//     description:
//       "The Xiaomi X Series TV presents an unparalleled home entertainment experience with its 4K clarity, bezel-less design, Dolby Vision, Vivid Picture Engine, extensive colour gamut, MEMC Engine Reality Flow, powerful sound, Google TV integration, Patchwall and Patchwall+ access, optimised performance, and future-ready connectivity. Elevate your entertainment journey with the Xiaomi X Series TV and embark on an extraordinary cinematic adventure within the comforts of your own home.",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 204,
//     sub_sub_category: null,
//     brand_name: 219,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "32999.0",
//     variant_id: "7094",
//     variant_name:
//       "Xiaomi X Series 125 cm (50 inch) Ultra HD (4K) LED Smart Google TV 2023 Edition with 4K Dolby Vision | HDR 10 | Dolby Audio |,DTS X | DTS Virtual: X | Vivid Picture Engine",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/f292eae10c29ca39ad756bff57394d55600x60085.webp",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3633,
//     Meta_Title:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     Meta_Description:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     Meta_Keyword:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     bar_code: "4140215248760",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_IEc7TEy_JWrIoKT.png",
//     title:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     HSN: "85171290",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: "",
//     price: "",
//     discount_percent: 0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_48_7atvVS4_rioWeSp.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "xiaomi-oled-vision-4k-ultra-hd-smart-android-tv-with-dolby-vision-iq-and-dolby-atmos",
//     lastedit_date: "2023-07-18T20:32:16.984333",
//     overview:
//       '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/x1.png" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/x2.png" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/x3.png" alt="" /></p>',
//     videos: "<p>None</p>",
//     description:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 204,
//     sub_sub_category: null,
//     brand_name: 219,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "",
//     variant_id: "6036",
//     variant_name:
//       "Xiaomi OLED Vision 138.8 cm (55 inches) 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T160657.jpg",
//     stock_sataus: "Out-stock",
//   },
//   {
//     id: 3632,
//     Meta_Title: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     Meta_Description: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     Meta_Keyword: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     bar_code: "6115252381044",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_6d1DFrD_k7Gl8rS.png",
//     title: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 52900.0,
//     price: 29990.0,
//     discount_percent: 43.31,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_33_McTKKUa_vrB154M.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-ultra-hd-4k-led-smart-tizen-tv",
//     lastedit_date: "2023-07-18T20:32:24.062818",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "29990.0",
//     variant_id: "6035",
//     variant_name:
//       "Samsung Crystal 4K 108 cm (43 inch) Ultra HD (4K) LED Smart Tizen TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T164044.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3631,
//     Meta_Title: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     Meta_Description: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     Meta_Keyword: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     bar_code: "1343158890451",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_VpD2SKL_5GwuQEX.png",
//     title: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 104900.0,
//     price: 104900.0,
//     discount_percent: 0.0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_25_LPj8gOp.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-series-7-ultra-hd-4k-led-smart-tizen-tv",
//     lastedit_date: "2023-07-18T20:32:29.988429",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "104900.0",
//     variant_id: "6034",
//     variant_name:
//       "SAMSUNG Series 7 138 cm (55 inch) Ultra HD (4K) LED Smart Tizen TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T164636.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3630,
//     Meta_Title: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     Meta_Description: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     Meta_Keyword: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     bar_code: "3793320092080",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_gNQOJko_ZDbijoj.png",
//     title: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 144900.0,
//     price: 87990.0,
//     discount_percent: 39.28,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_80_Xu1uVtO.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-qled-ultra-hd-4k-smart-tv",
//     lastedit_date: "2023-07-18T20:32:36.615786",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "87990.0",
//     variant_id: "6033",
//     variant_name:
//       "SAMSUNG The Frame 138 cm (55 inch) QLED Ultra HD (4K) Smart Tizen TV with Matte Display(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T165736.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3628,
//     Meta_Title: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     Meta_Description: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     Meta_Keyword: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     bar_code: "6425524470452",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_M4et2x6_KeeiDyE.png",
//     title: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 24900.0,
//     price: 22499.0,
//     discount_percent: 9.64,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_14_kfgT0yF_yxoGnXk_FjaUJDL.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-n4200-hd-ready-led-smart-tizen-tv",
//     lastedit_date: "2023-07-18T20:32:43.025277",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "22499.0",
//     variant_id: "6031",
//     variant_name:
//       "SAMSUNG N4200 80 cm (32 inch) HD Ready LED Smart Tizen TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T170731.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3626,
//     Meta_Title: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     Meta_Description: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     Meta_Keyword: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     bar_code: "3509069664842",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_BXdVBdT_WRtndCS.png",
//     title: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 241900.0,
//     price: 241900.0,
//     discount_percent: 0.0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_21_c6s7gVc_OR76doL.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-ultra-hd-4k-led-smart-tizen-tv",
//     lastedit_date: "2023-07-18T20:32:49.212175",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "241900.0",
//     variant_id: "6029",
//     variant_name:
//       "SAMSUNG 138 cm (55 inch) Ultra HD (4K) LED Smart Tizen TV9( Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T171400.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3624,
//     Meta_Title:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     Meta_Description:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     Meta_Keyword:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     bar_code: "2652051842429",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_e51PxNa_oTlqad1.png",
//     title:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     HSN: "8525",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 47999.0,
//     price: 32999.0,
//     discount_percent: 31.25,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_64_SLKn2sw_vwmI0AK.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "motorola-zx3-ultra-hd-4k-led-smart-android-tv-with-dolby-atmos-and-dolby-vision",
//     lastedit_date: "2023-07-18T20:32:56.106602",
//     overview: "None",
//     videos: "None",
//     description:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 201,
//     sub_sub_category: null,
//     brand_name: 228,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "32999.0",
//     variant_id: "6027",
//     variant_name:
//       "MOTOROLA ZX3 108 cm (43 inch) Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision (Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T171953.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3623,
//     Meta_Title:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     Meta_Description:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     Meta_Keyword:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     bar_code: "3300625608733",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_Ol0xRcA_jO6zsg3.png",
//     title:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     HSN: "8525",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 46050.0,
//     price: 30999.0,
//     discount_percent: 32.68,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_75_F2q7Dxv_qzpk6Hq.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "motorola-zx-ultra-hd-4k-led-smart-android-tv-with-wireless-gamepad",
//     lastedit_date: "2023-07-18T20:33:02.309223",
//     overview: "None",
//     videos: "None",
//     description:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 201,
//     sub_sub_category: null,
//     brand_name: 228,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "30999.0",
//     variant_id: "6026",
//     variant_name:
//       "MOTOROLA ZX 109 cm (43 inch) Ultra HD (4K) LED Smart Android TV with Wireless Gamepad(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T172639.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3621,
//     Meta_Title:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     Meta_Description:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     Meta_Keyword:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     bar_code: "8461265591641",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_beumY8t_9ZEWNWy.png",
//     title:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     HSN: "8525",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 61999.0,
//     price: 45999.0,
//     discount_percent: 25.81,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_68_5ASTNJH_mXJIBEr.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "motorola-zx-pro-ultra-hd-4k-led-smart-android-tv-with-wireless-gamepad",
//     lastedit_date: "2023-07-18T20:33:08.968210",
//     overview: "None",
//     videos: "None",
//     description:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 201,
//     sub_sub_category: null,
//     brand_name: 228,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "45999.0",
//     variant_id: "6024",
//     variant_name:
//       "MOTOROLA ZX Pro 139 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Wireless Gamepad (Black) ",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T173254.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3620,
//     Meta_Title:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     Meta_Description:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     Meta_Keyword:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     bar_code: "5737776419518",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_Q1UtCKk_xMv6fXK.png",
//     title:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     HSN: "8525",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 59999.0,
//     price: 48999.0,
//     discount_percent: 18.33,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_71_H6vPH6q_up8Tz0J.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "motorola-revou-2-ultra-hd-4k-led-smart-android-tv-with-dolby-atmos-and-dolby-vision",
//     lastedit_date: "2023-07-18T20:33:16.056956",
//     overview: "None",
//     videos: "None",
//     description:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 201,
//     sub_sub_category: null,
//     brand_name: 228,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "48999.0",
//     variant_id: "6023",
//     variant_name:
//       "MOTOROLA Revou 139 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision (Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T173834.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3618,
//     Meta_Title:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     Meta_Description:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     Meta_Keyword:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     bar_code: "8881620210343",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_wTXuupU_y5WYbu3.png",
//     title:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     HSN: "85171290",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: "",
//     price: "",
//     discount_percent: 0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_52_qKu0lVp_P3cd76K.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "mi-q1-qled-ultra-hd-4k-smart-android-tv-dolby-vision-30w-dolby-audio",
//     lastedit_date: "2023-07-18T20:33:22.383765",
//     overview: "None",
//     videos: "None",
//     description:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 199,
//     sub_sub_category: null,
//     brand_name: 237,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "",
//     variant_id: "6021",
//     variant_name:
//       "Mi Q1 138.8 cm (55 inch) QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T174342.jpg",
//     stock_sataus: "Out-stock",
//   },
//   {
//     id: 3617,
//     Meta_Title:
//       "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
//     Meta_Description:
//       "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
//     Meta_Keyword:
//       "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
//     bar_code: "3577541452423",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_YCNDzcF_SJgAQoa.png",
//     title: "Mi TV 5X Series",
//     HSN: "85171290",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 69999.0,
//     price: 44999.0,
//     discount_percent: 35.71,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_41_vh3LxjK_rv4AFSL.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "mi-tv-5x-series",
//     lastedit_date: "2023-07-18T20:33:29.642915",
//     overview: "",
//     videos: "",
//     description:
//       "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 199,
//     sub_sub_category: null,
//     brand_name: 237,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "44999.0",
//     variant_id: "6020",
//     variant_name:
//       "Mi 5X 138.8 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T175538.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3616,
//     Meta_Title: "Mi 4C HD Ready LED Smart Android TV",
//     Meta_Description: "Mi 4C HD Ready LED Smart Android TV",
//     Meta_Keyword: "Mi 4C HD Ready LED Smart Android TV",
//     bar_code: "8017413882293",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_i6RlIpV_MHrq9sN.png",
//     title: "Mi 4C HD Ready LED Smart Android TV",
//     HSN: "85171290",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: "",
//     price: "",
//     discount_percent: 0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_60_SHyUJB8.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "mi-4c-hd-ready-led-smart-android-tv",
//     lastedit_date: "2023-07-18T20:33:33.581837",
//     overview: "None",
//     videos: "None",
//     description: "Mi 4C HD Ready LED Smart Android TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 199,
//     sub_sub_category: null,
//     brand_name: 237,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "",
//     variant_id: "6019",
//     variant_name: "Mi 4C 80 cm (32 inch) HD Ready LED Smart Android TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T190331.jpg",
//     stock_sataus: "Out-stock",
//   },
//   {
//     id: 3614,
//     Meta_Title: "LG Ultra HD (4K) LED Smart WebOS TV",
//     Meta_Description: "LG Ultra HD (4K) LED Smart WebOS TV",
//     Meta_Keyword: "LG Ultra HD (4K) LED Smart WebOS TV",
//     bar_code: "3022428314801",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_UABtZzb_JD2Tuwu.png",
//     title: "LG Ultra HD (4K) LED Smart WebOS TV",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 49990.0,
//     price: 30490.0,
//     discount_percent: 39.01,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_20_p6dTZFX_jMOkrgR_iOaj5O6.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-ultra-hd-4k-led-smart-webos-tv",
//     lastedit_date: "2023-07-18T20:34:01.942784",
//     overview: "None",
//     videos: "None",
//     description: "LG Ultra HD (4K) LED Smart WebOS TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "30490.0",
//     variant_id: "6017",
//     variant_name:
//       "LG UQ7500 108 cm (43 inch) Ultra HD (4K) LED Smart WebOS TV 2022 Edition(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T095858.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3613,
//     Meta_Title: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     Meta_Description: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     Meta_Keyword: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     bar_code: "1699144862248",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_y4JoQl0_pZZgfSz.png",
//     title: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 109990.0,
//     price: 74990.0,
//     discount_percent: 31.82,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_11_UBqstEs_fg8nLLw.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-oled-ultra-hd-4k-smart-webos-tv",
//     lastedit_date: "2023-07-18T20:34:08.252786",
//     overview: "None",
//     videos: "None",
//     description: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "74990.0",
//     variant_id: "6016",
//     variant_name:
//       "LG 121 cm (48 inch) OLED Ultra HD (4K) Smart WebOS TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T100826.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3611,
//     Meta_Title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     Meta_Description:
//       "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     Meta_Keyword: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     bar_code: "4548825373115",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_bcJirRc_smLFals.png",
//     title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 61990.0,
//     price: 39990.0,
//     discount_percent: 35.49,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_8_aNEfIsq_gva6jUS.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-nanocell-ultra-hd-4k-led-smart-webos-tv-2022-edition",
//     lastedit_date: "2023-07-18T20:34:15.045705",
//     overview:
//       '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/1a.avif" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/2a.avif" alt="" /></p>',
//     videos: "<p>None</p>",
//     description: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "39990.0",
//     variant_id: "6014",
//     variant_name:
//       "LG Nanocell 108 cm (43 inch) Ultra HD (4K) LED Smart WebOS TV 2022 Edition (Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T101455.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3610,
//     Meta_Title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     Meta_Description: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     Meta_Keyword: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     bar_code: "1751124557008",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_rHAnxeO_GyEh3BZ.png",
//     title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 129990.0,
//     price: 59990.0,
//     discount_percent: 53.85,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_27_lGFxi7M_TNhAKTO.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-nanocell-ultra-hd-4k-led-smart-webos-tv",
//     lastedit_date: "2023-07-18T20:34:21.151928",
//     overview:
//       '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/1_S7hmdJR.jpg" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/2_aXl0Nyf.jpg" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/3_xZabGkd.webp" alt="" /></p>',
//     videos: "<p>None</p>",
//     description: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "59990.0",
//     variant_id: "6013",
//     variant_name:
//       "LG Nanocell 139 cm (55 inch) Ultra HD (4K) LED Smart WebOS TV (Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T102154.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3608,
//     Meta_Title: "LG Full HD LED Smart WebOS TV",
//     Meta_Description: "LG Full HD LED Smart WebOS TV",
//     Meta_Keyword: "LG Full HD LED Smart WebOS TV",
//     bar_code: "9999249122431",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_UsgZPMw_VLCv8Yi.png",
//     title: "LG Full HD LED Smart WebOS TV",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 40990.0,
//     price: 28990.0,
//     discount_percent: 29.28,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_16_mOGGoug_xbn8Xcz.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-full-hd-led-smart-webos-tv",
//     lastedit_date: "2023-07-18T20:34:24.937507",
//     overview:
//       '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/1_xTXhWn1.webp" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/2_dDIVqzZ.webp" alt="" />None</p>',
//     videos: "<p>None</p>",
//     description: "LG Full HD LED Smart WebOS TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "28990.0",
//     variant_id: "6011",
//     variant_name:
//       "LG 108 cm (43 inch) Full HD LED Smart WebOS TV(Ceramic Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T102937.jpg",
//     stock_sataus: "In-stock",
//   },
// ];
// const TvElectronics = () => {
//   const boxRef = useRef(null);

//   // Auto-scroll every 4 seconds (infinite loop without CSS)
//   useEffect(() => {
//     if (!product_deatils.length) return;

//     const interval = setInterval(() => {
//       const box = boxRef.current;
//       if (!box) return;

//       const maxScroll = box.scrollWidth - box.clientWidth;

//       // END par pahunch gaya → START par jump
//       if (box.scrollLeft >= maxScroll - 5) {
//         box.scrollLeft = 0; // instant jump (no CSS needed)
//       } else {
//         box.scrollLeft += 250; // smooth manual scroll
//       }
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [product_deatils.length]);

//   // Manual Scroll Buttons
//   const scrollLeft = () => {
//     const box = boxRef.current;
//     if (!box) return;

//     box.scrollLeft -= 250;
//   };

//   const scrollRight = () => {
//     const box = boxRef.current;
//     if (!box) return;

//     const maxScroll = box.scrollWidth - box.clientWidth;

//     if (box.scrollLeft >= maxScroll - 5) {
//       box.scrollLeft = 0; // reset on manual scroll also
//     } else {
//       box.scrollLeft += 250;
//     }
//   };

//   return (
//     <>
//       <div
//         className="w-full bg-white rounded-lg shadow p-3 grid grid-cols-1 lg:grid-cols-[72%_28%]
//        gap-4"
//       >
//         {/* RIGHT SECTION CONTENT (NOW ON LEFT SIDE) */}
//         <div className="relative">
//           {/* TOP TITLE ROW */}
//           <div className="flex items-center justify-between h-10 bg-gray-400 px-2 mb-2">
//             <h2 className="text-xl font-semibold text-gray-800">
//               Tv & Electronics
//             </h2>

//             <button className="text-blue-600 font-medium hover:underline">
//               See All
//             </button>
//           </div>

//           {/* LEFT ARROW BUTTON */}
//           <button
//             onClick={scrollLeft}
//             className="hidden lg:flex absolute left-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//           >
//             ◀
//           </button>

//           {/* RIGHT ARROW BUTTON */}
//           <button
//             onClick={scrollRight}
//             className="hidden lg:flex absolute right-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//           >
//             ▶
//           </button>

//           {/* SCROLLABLE CARD ROW */}
//           <div
//             ref={boxRef}
//             className="flex gap-4 overflow-x-hidden scroll-smooth py-2 px-1 scrollbar-hide"
//           >
//             {product_deatils.map((item) => (
//               <div
//                 key={item.id}
//                 className="min-w-[220px]   bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 
//           shadow-[0_4px_12px_rgba(0,0,0,0.12)]
//           hover:shadow-[0_6px_20px_rgba(0,0,0,0.18)]
//           hover:-translate-y-1 transition-all duration-300 border  border-gray-100"
//               >
//                 <img
//                   src={item.variant_image}
//                   alt={item.title}
//                   className="w-full h-36 object-contain rounded-lg bg-white shadow-inner"
//                 />

//                 <h3 className="text-[14px] font-bold mt-2 text-gray-900 leading-tight line-clamp-2">
//                   {item.variant_name}
//                 </h3>

//                 <p
//                   className={`mt-2 text-[13px] font-semibold ${
//                     item.stock_sataus === "In-stock"
//                       ? "text-green-600"
//                       : "text-red-500"
//                   }`}
//                 >
//                   {item.stock_sataus}
//                 </p>

//                 <span className="text-lg font-extrabold text-black mt-1 block">
//                   ₹{item.price}
//                 </span>

//                 <div className="flex items-center gap-2 text-xs mt-1">
//                   <span className="line-through text-gray-500">
//                     ₹{item.mrp}
//                   </span>
//                   <span className="text-green-600 font-semibold">
//                     {item.discount_percent}% Off
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* LEFT IMAGE NOW MOVED TO RIGHT SIDE */}
//         <div className="w-full h-full">
//           <img
//             src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/tv_3PbwT80_1.jpg"
//             alt="side-banner"
//             className="w-full h-full object-cover rounded-lg"
//           />
//         </div>
//       </div>
//     </>
//   );
// };

// export default TvElectronics;




// import React, { useRef, useEffect } from "react";

// const product_deatils = [
//   {
//     id: 3832,
//     Meta_Title: "",
//     Meta_Description: "",
//     Meta_Keyword: "",
//     bar_code: "2840572689683",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/barcode_images/barcode_unique_no_cOxMW3z.png",
//     title: "Xiaomi Smart TV A Series",
//     HSN: "85171300",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 10.0,
//     mrp: 35999.0,
//     price: 23999.0,
//     discount_percent: 33.33,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/8bc1ed3d807e0ca02dc8822b7130fc59600x60085.webp",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "xiaomi-smart-tv-a-series",
//     lastedit_date: "2024-06-26T19:24:26.704442",
//     overview: "",
//     videos: "",
//     description:
//       "With the Xiaomi TV, your living room becomes a gateway to an entertainment paradise. Indulge in breathtaking visuals, captivating sound, and an array of content that suits your preferences perfectly. Whether you're a movie enthusiast, a sports fanatic, or a binge-watching connoisseur, this TV caters to your every need.",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 204,
//     sub_sub_category: null,
//     brand_name: 219,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "23999.0",
//     variant_id: "7097",
//     variant_name:
//       "Xiaomi A series 108 cm (43 inch) Full HD LED Smart Google TV 2023 Edition with FHD | Dolby Audio | DTS : HD | DTS Virtual : X | Vivid Picture Engine",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/b031d78e4c19876c45c0433541510897600x60085.webp",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3831,
//     Meta_Title: "",
//     Meta_Description: "",
//     Meta_Keyword: "",
//     bar_code: "4265063303648",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/barcode_images/barcode_unique_no_kKpyB9q.png",
//     title: "Xiaomi Smart TV X Series",
//     HSN: "85287217",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 10.0,
//     mrp: 44999.0,
//     price: 32999.0,
//     discount_percent: 26.67,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/0ed7fd8f25c19377476cdc51b464e35d600x60085.webp",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "xiaomi-smart-tv-x-series",
//     lastedit_date: "2024-07-05T13:32:24.306197",
//     overview: "",
//     videos: "",
//     description:
//       "The Xiaomi X Series TV presents an unparalleled home entertainment experience with its 4K clarity, bezel-less design, Dolby Vision, Vivid Picture Engine, extensive colour gamut, MEMC Engine Reality Flow, powerful sound, Google TV integration, Patchwall and Patchwall+ access, optimised performance, and future-ready connectivity. Elevate your entertainment journey with the Xiaomi X Series TV and embark on an extraordinary cinematic adventure within the comforts of your own home.",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 204,
//     sub_sub_category: null,
//     brand_name: 219,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "32999.0",
//     variant_id: "7094",
//     variant_name:
//       "Xiaomi X Series 125 cm (50 inch) Ultra HD (4K) LED Smart Google TV 2023 Edition with 4K Dolby Vision | HDR 10 | Dolby Audio |,DTS X | DTS Virtual: X | Vivid Picture Engine",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/f292eae10c29ca39ad756bff57394d55600x60085.webp",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3633,
//     Meta_Title:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     Meta_Description:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     Meta_Keyword:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     bar_code: "4140215248760",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_IEc7TEy_JWrIoKT.png",
//     title:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     HSN: "85171290",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: "",
//     price: "",
//     discount_percent: 0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_48_7atvVS4_rioWeSp.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "xiaomi-oled-vision-4k-ultra-hd-smart-android-tv-with-dolby-vision-iq-and-dolby-atmos",
//     lastedit_date: "2023-07-18T20:32:16.984333",
//     overview:
//       '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/x1.png" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/x2.png" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/x3.png" alt="" /></p>',
//     videos: "<p>None</p>",
//     description:
//       "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 204,
//     sub_sub_category: null,
//     brand_name: 219,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "",
//     variant_id: "6036",
//     variant_name:
//       "Xiaomi OLED Vision 138.8 cm (55 inches) 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T160657.jpg",
//     stock_sataus: "Out-stock",
//   },
//   {
//     id: 3632,
//     Meta_Title: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     Meta_Description: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     Meta_Keyword: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     bar_code: "6115252381044",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_6d1DFrD_k7Gl8rS.png",
//     title: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 52900.0,
//     price: 29990.0,
//     discount_percent: 43.31,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_33_McTKKUa_vrB154M.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-ultra-hd-4k-led-smart-tizen-tv",
//     lastedit_date: "2023-07-18T20:32:24.062818",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "29990.0",
//     variant_id: "6035",
//     variant_name:
//       "Samsung Crystal 4K 108 cm (43 inch) Ultra HD (4K) LED Smart Tizen TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T164044.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3631,
//     Meta_Title: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     Meta_Description: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     Meta_Keyword: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     bar_code: "1343158890451",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_VpD2SKL_5GwuQEX.png",
//     title: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 104900.0,
//     price: 104900.0,
//     discount_percent: 0.0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_25_LPj8gOp.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-series-7-ultra-hd-4k-led-smart-tizen-tv",
//     lastedit_date: "2023-07-18T20:32:29.988429",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "104900.0",
//     variant_id: "6034",
//     variant_name:
//       "SAMSUNG Series 7 138 cm (55 inch) Ultra HD (4K) LED Smart Tizen TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T164636.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3630,
//     Meta_Title: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     Meta_Description: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     Meta_Keyword: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     bar_code: "3793320092080",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_gNQOJko_ZDbijoj.png",
//     title: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 144900.0,
//     price: 87990.0,
//     discount_percent: 39.28,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_80_Xu1uVtO.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-qled-ultra-hd-4k-smart-tv",
//     lastedit_date: "2023-07-18T20:32:36.615786",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG QLED Ultra HD (4K) Smart TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "87990.0",
//     variant_id: "6033",
//     variant_name:
//       "SAMSUNG The Frame 138 cm (55 inch) QLED Ultra HD (4K) Smart Tizen TV with Matte Display(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T165736.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3628,
//     Meta_Title: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     Meta_Description: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     Meta_Keyword: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     bar_code: "6425524470452",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_M4et2x6_KeeiDyE.png",
//     title: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 24900.0,
//     price: 22499.0,
//     discount_percent: 9.64,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_14_kfgT0yF_yxoGnXk_FjaUJDL.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-n4200-hd-ready-led-smart-tizen-tv",
//     lastedit_date: "2023-07-18T20:32:43.025277",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "22499.0",
//     variant_id: "6031",
//     variant_name:
//       "SAMSUNG N4200 80 cm (32 inch) HD Ready LED Smart Tizen TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T170731.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3626,
//     Meta_Title: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     Meta_Description: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     Meta_Keyword: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     bar_code: "3509069664842",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_BXdVBdT_WRtndCS.png",
//     title: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     HSN: "8517",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 241900.0,
//     price: 241900.0,
//     discount_percent: 0.0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_21_c6s7gVc_OR76doL.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "samsung-ultra-hd-4k-led-smart-tizen-tv",
//     lastedit_date: "2023-07-18T20:32:49.212175",
//     overview: "",
//     videos: "",
//     description: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 202,
//     sub_sub_category: null,
//     brand_name: 220,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "241900.0",
//     variant_id: "6029",
//     variant_name:
//       "SAMSUNG 138 cm (55 inch) Ultra HD (4K) LED Smart Tizen TV9( Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T171400.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3624,
//     Meta_Title:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     Meta_Description:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     Meta_Keyword:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     bar_code: "2652051842429",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_e51PxNa_oTlqad1.png",
//     title:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     HSN: "8525",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 47999.0,
//     price: 32999.0,
//     discount_percent: 31.25,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_64_SLKn2sw_vwmI0AK.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "motorola-zx3-ultra-hd-4k-led-smart-android-tv-with-dolby-atmos-and-dolby-vision",
//     lastedit_date: "2023-07-18T20:32:56.106602",
//     overview: "None",
//     videos: "None",
//     description:
//       "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 201,
//     sub_sub_category: null,
//     brand_name: 228,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "32999.0",
//     variant_id: "6027",
//     variant_name:
//       "MOTOROLA ZX3 108 cm (43 inch) Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision (Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T171953.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3623,
//     Meta_Title:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     Meta_Description:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     Meta_Keyword:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     bar_code: "3300625608733",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_Ol0xRcA_jO6zsg3.png",
//     title:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     HSN: "8525",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 46050.0,
//     price: 30999.0,
//     discount_percent: 32.68,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_75_F2q7Dxv_qzpk6Hq.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "motorola-zx-ultra-hd-4k-led-smart-android-tv-with-wireless-gamepad",
//     lastedit_date: "2023-07-18T20:33:02.309223",
//     overview: "None",
//     videos: "None",
//     description:
//       "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 201,
//     sub_sub_category: null,
//     brand_name: 228,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "30999.0",
//     variant_id: "6026",
//     variant_name:
//       "MOTOROLA ZX 109 cm (43 inch) Ultra HD (4K) LED Smart Android TV with Wireless Gamepad(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T172639.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3621,
//     Meta_Title:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     Meta_Description:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     Meta_Keyword:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     bar_code: "8461265591641",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_beumY8t_9ZEWNWy.png",
//     title:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     HSN: "8525",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 61999.0,
//     price: 45999.0,
//     discount_percent: 25.81,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_68_5ASTNJH_mXJIBEr.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "motorola-zx-pro-ultra-hd-4k-led-smart-android-tv-with-wireless-gamepad",
//     lastedit_date: "2023-07-18T20:33:08.968210",
//     overview: "None",
//     videos: "None",
//     description:
//       "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 201,
//     sub_sub_category: null,
//     brand_name: 228,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "45999.0",
//     variant_id: "6024",
//     variant_name:
//       "MOTOROLA ZX Pro 139 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Wireless Gamepad (Black) ",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T173254.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3620,
//     Meta_Title:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     Meta_Description:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     Meta_Keyword:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     bar_code: "5737776419518",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_Q1UtCKk_xMv6fXK.png",
//     title:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     HSN: "8525",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 59999.0,
//     price: 48999.0,
//     discount_percent: 18.33,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_71_H6vPH6q_up8Tz0J.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "motorola-revou-2-ultra-hd-4k-led-smart-android-tv-with-dolby-atmos-and-dolby-vision",
//     lastedit_date: "2023-07-18T20:33:16.056956",
//     overview: "None",
//     videos: "None",
//     description:
//       "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 201,
//     sub_sub_category: null,
//     brand_name: 228,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "48999.0",
//     variant_id: "6023",
//     variant_name:
//       "MOTOROLA Revou 139 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision (Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T173834.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3618,
//     Meta_Title:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     Meta_Description:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     Meta_Keyword:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     bar_code: "8881620210343",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_wTXuupU_y5WYbu3.png",
//     title:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     HSN: "85171290",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: "",
//     price: "",
//     discount_percent: 0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_52_qKu0lVp_P3cd76K.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "mi-q1-qled-ultra-hd-4k-smart-android-tv-dolby-vision-30w-dolby-audio",
//     lastedit_date: "2023-07-18T20:33:22.383765",
//     overview: "None",
//     videos: "None",
//     description:
//       "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 199,
//     sub_sub_category: null,
//     brand_name: 237,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "",
//     variant_id: "6021",
//     variant_name:
//       "Mi Q1 138.8 cm (55 inch) QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T174342.jpg",
//     stock_sataus: "Out-stock",
//   },
//   {
//     id: 3617,
//     Meta_Title:
//       "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
//     Meta_Description:
//       "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
//     Meta_Keyword:
//       "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
//     bar_code: "3577541452423",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_YCNDzcF_SJgAQoa.png",
//     title: "Mi TV 5X Series",
//     HSN: "85171290",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 69999.0,
//     price: 44999.0,
//     discount_percent: 35.71,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_41_vh3LxjK_rv4AFSL.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "mi-tv-5x-series",
//     lastedit_date: "2023-07-18T20:33:29.642915",
//     overview: "",
//     videos: "",
//     description:
//       "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 199,
//     sub_sub_category: null,
//     brand_name: 237,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "44999.0",
//     variant_id: "6020",
//     variant_name:
//       "Mi 5X 138.8 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T175538.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3616,
//     Meta_Title: "Mi 4C HD Ready LED Smart Android TV",
//     Meta_Description: "Mi 4C HD Ready LED Smart Android TV",
//     Meta_Keyword: "Mi 4C HD Ready LED Smart Android TV",
//     bar_code: "8017413882293",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_i6RlIpV_MHrq9sN.png",
//     title: "Mi 4C HD Ready LED Smart Android TV",
//     HSN: "85171290",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: "",
//     price: "",
//     discount_percent: 0,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_60_SHyUJB8.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "mi-4c-hd-ready-led-smart-android-tv",
//     lastedit_date: "2023-07-18T20:33:33.581837",
//     overview: "None",
//     videos: "None",
//     description: "Mi 4C HD Ready LED Smart Android TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 199,
//     sub_sub_category: null,
//     brand_name: 237,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "",
//     variant_id: "6019",
//     variant_name: "Mi 4C 80 cm (32 inch) HD Ready LED Smart Android TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T190331.jpg",
//     stock_sataus: "Out-stock",
//   },
//   {
//     id: 3614,
//     Meta_Title: "LG Ultra HD (4K) LED Smart WebOS TV",
//     Meta_Description: "LG Ultra HD (4K) LED Smart WebOS TV",
//     Meta_Keyword: "LG Ultra HD (4K) LED Smart WebOS TV",
//     bar_code: "3022428314801",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_UABtZzb_JD2Tuwu.png",
//     title: "LG Ultra HD (4K) LED Smart WebOS TV",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 49990.0,
//     price: 30490.0,
//     discount_percent: 39.01,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_20_p6dTZFX_jMOkrgR_iOaj5O6.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-ultra-hd-4k-led-smart-webos-tv",
//     lastedit_date: "2023-07-18T20:34:01.942784",
//     overview: "None",
//     videos: "None",
//     description: "LG Ultra HD (4K) LED Smart WebOS TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "30490.0",
//     variant_id: "6017",
//     variant_name:
//       "LG UQ7500 108 cm (43 inch) Ultra HD (4K) LED Smart WebOS TV 2022 Edition(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T095858.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3613,
//     Meta_Title: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     Meta_Description: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     Meta_Keyword: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     bar_code: "1699144862248",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_y4JoQl0_pZZgfSz.png",
//     title: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 109990.0,
//     price: 74990.0,
//     discount_percent: 31.82,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_11_UBqstEs_fg8nLLw.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-oled-ultra-hd-4k-smart-webos-tv",
//     lastedit_date: "2023-07-18T20:34:08.252786",
//     overview: "None",
//     videos: "None",
//     description: "LG OLED Ultra HD (4K) Smart WebOS TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "74990.0",
//     variant_id: "6016",
//     variant_name:
//       "LG 121 cm (48 inch) OLED Ultra HD (4K) Smart WebOS TV(Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T100826.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3611,
//     Meta_Title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     Meta_Description:
//       "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     Meta_Keyword: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     bar_code: "4548825373115",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_bcJirRc_smLFals.png",
//     title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 61990.0,
//     price: 39990.0,
//     discount_percent: 35.49,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_8_aNEfIsq_gva6jUS.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-nanocell-ultra-hd-4k-led-smart-webos-tv-2022-edition",
//     lastedit_date: "2023-07-18T20:34:15.045705",
//     overview:
//       '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/1a.avif" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/2a.avif" alt="" /></p>',
//     videos: "<p>None</p>",
//     description: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "39990.0",
//     variant_id: "6014",
//     variant_name:
//       "LG Nanocell 108 cm (43 inch) Ultra HD (4K) LED Smart WebOS TV 2022 Edition (Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T101455.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3610,
//     Meta_Title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     Meta_Description: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     Meta_Keyword: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     bar_code: "1751124557008",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_rHAnxeO_GyEh3BZ.png",
//     title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 129990.0,
//     price: 59990.0,
//     discount_percent: 53.85,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_27_lGFxi7M_TNhAKTO.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-nanocell-ultra-hd-4k-led-smart-webos-tv",
//     lastedit_date: "2023-07-18T20:34:21.151928",
//     overview:
//       '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/1_S7hmdJR.jpg" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/2_aXl0Nyf.jpg" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/3_xZabGkd.webp" alt="" /></p>',
//     videos: "<p>None</p>",
//     description: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "59990.0",
//     variant_id: "6013",
//     variant_name:
//       "LG Nanocell 139 cm (55 inch) Ultra HD (4K) LED Smart WebOS TV (Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T102154.jpg",
//     stock_sataus: "In-stock",
//   },
//   {
//     id: 3608,
//     Meta_Title: "LG Full HD LED Smart WebOS TV",
//     Meta_Description: "LG Full HD LED Smart WebOS TV",
//     Meta_Keyword: "LG Full HD LED Smart WebOS TV",
//     bar_code: "9999249122431",
//     bar_code_image:
//       "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_UsgZPMw_VLCv8Yi.png",
//     title: "LG Full HD LED Smart WebOS TV",
//     HSN: "8473",
//     sgst: 0.0,
//     cgst: 0.0,
//     igst: 0.0,
//     quantity: 100.0,
//     mrp: 40990.0,
//     price: 28990.0,
//     discount_percent: 29.28,
//     image:
//       "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_16_mOGGoug_xbn8Xcz.jpg",
//     is_wallet: false,
//     is_bestseller: false,
//     is_active_for_user: true,
//     is_active_return: false,
//     is_active_replacement: false,
//     arriving_soon: false,
//     show_for_user: true,
//     admin_permission: "Approved",
//     slug: "lg-full-hd-led-smart-webos-tv",
//     lastedit_date: "2023-07-18T20:34:24.937507",
//     overview:
//       '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/1_xTXhWn1.webp" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/2_dDIVqzZ.webp" alt="" />None</p>',
//     videos: "<p>None</p>",
//     description: "LG Full HD LED Smart WebOS TV",
//     youtube_videos: null,
//     store_id: 1,
//     main_category: 25,
//     sub_category: 184,
//     sub_sub_category: null,
//     brand_name: 238,
//     permission: 1,
//     frequently_bought_together: [],
//     whishlist_status: "No",
//     add_to_cart_status: "No",
//     actual_price: "28990.0",
//     variant_id: "6011",
//     variant_name:
//       "LG 108 cm (43 inch) Full HD LED Smart WebOS TV(Ceramic Black)",
//     variant_image:
//       "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T102937.jpg",
//     stock_sataus: "In-stock",
//   },
// ];
// const TvElectronics = () => {
//   const boxRef = useRef(null);

//   // Auto-scroll every 4 seconds (infinite loop without CSS)
//   useEffect(() => {
//     if (!product_deatils.length) return;

//     const interval = setInterval(() => {
//       const box = boxRef.current;
//       if (!box) return;

//       const maxScroll = box.scrollWidth - box.clientWidth;

//       // END par pahunch gaya → START par jump
//       if (box.scrollLeft >= maxScroll - 5) {
//         box.scrollLeft = 0; // instant jump (no CSS needed)
//       } else {
//         box.scrollLeft += 250; // smooth manual scroll
//       }
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [product_deatils.length]);

//   // Manual Scroll Buttons
//   const scrollLeft = () => {
//     const box = boxRef.current;
//     if (!box) return;

//     box.scrollLeft -= 250;
//   };

//   const scrollRight = () => {
//     const box = boxRef.current;
//     if (!box) return;

//     const maxScroll = box.scrollWidth - box.clientWidth;

//     if (box.scrollLeft >= maxScroll - 5) {
//       box.scrollLeft = 0; // reset on manual scroll also
//     } else {
//       box.scrollLeft += 250;
//     }
//   };

//   return (
//     <>
//       <div
//         className="w-full bg-white rounded-lg shadow p-3 grid grid-cols-1 lg:grid-cols-[72%_28%]
//        gap-4"
//       >
//         {/* RIGHT SECTION CONTENT (NOW ON LEFT SIDE) */}
//         <div className="relative">
//           {/* TOP TITLE ROW */}
//           <div className="flex items-center justify-between h-10 bg-gray-400 px-2 mb-2">
//             <h2 className="text-xl font-semibold text-gray-800">
//               Tv & Electronics
//             </h2>

//             <button className="text-blue-600 font-medium hover:underline">
//               See All
//             </button>
//           </div>

//           {/* LEFT ARROW BUTTON */}
//           <button
//             onClick={scrollLeft}
//             className="hidden lg:flex absolute left-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//           >
//             ◀
//           </button>

//           {/* RIGHT ARROW BUTTON */}
//           <button
//             onClick={scrollRight}
//             className="hidden lg:flex absolute right-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//           >
//             ▶
//           </button>

//           {/* SCROLLABLE CARD ROW */}
//           <div
//             ref={boxRef}
//             className="flex gap-4 overflow-x-hidden scroll-smooth py-2 px-1 scrollbar-hide"
//           >
//             {product_deatils.map((item) => (
//               <div
//                 key={item.id}
//                 className="min-w-[220px]   bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 
//           shadow-[0_4px_12px_rgba(0,0,0,0.12)]
//           hover:shadow-[0_6px_20px_rgba(0,0,0,0.18)]
//           hover:-translate-y-1 transition-all duration-300 border  border-gray-100"
//               >
//                 <img
//                   src={item.variant_image}
//                   alt={item.title}
//                   className="w-full h-36 object-contain rounded-lg bg-white shadow-inner"
//                 />

//                 <h3 className="text-[14px] font-bold mt-2 text-gray-900 leading-tight line-clamp-2">
//                   {item.variant_name}
//                 </h3>

//                 <p
//                   className={`mt-2 text-[13px] font-semibold ${
//                     item.stock_sataus === "In-stock"
//                       ? "text-green-600"
//                       : "text-red-500"
//                   }`}
//                 >
//                   {item.stock_sataus}
//                 </p>

//                 <span className="text-lg font-extrabold text-black mt-1 block">
//                   ₹{item.price}
//                 </span>

//                 <div className="flex items-center gap-2 text-xs mt-1">
//                   <span className="line-through text-gray-500">
//                     ₹{item.mrp}
//                   </span>
//                   <span className="text-green-600 font-semibold">
//                     {item.discount_percent}% Off
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* LEFT IMAGE NOW MOVED TO RIGHT SIDE */}
//         <div className="w-full h-full">
//           <img
//             src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/tv_3PbwT80_1.jpg"
//             alt="side-banner"
//             className="w-full h-full object-cover rounded-lg"
//           />
//         </div>
//       </div>
//     </>
//   );
// };

// export default TvElectronics;

import React, { useRef, useEffect } from "react";

const product_deatils = [
  {
    id: 3832,
    Meta_Title: "",
    Meta_Description: "",
    Meta_Keyword: "",
    bar_code: "2840572689683",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/barcode_images/barcode_unique_no_cOxMW3z.png",
    title: "Xiaomi Smart TV A Series",
    HSN: "85171300",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 10.0,
    mrp: 35999.0,
    price: 23999.0,
    discount_percent: 33.33,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/8bc1ed3d807e0ca02dc8822b7130fc59600x60085.webp",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "xiaomi-smart-tv-a-series",
    lastedit_date: "2024-06-26T19:24:26.704442",
    overview: "",
    videos: "",
    description:
      "With the Xiaomi TV, your living room becomes a gateway to an entertainment paradise. Indulge in breathtaking visuals, captivating sound, and an array of content that suits your preferences perfectly. Whether you're a movie enthusiast, a sports fanatic, or a binge-watching connoisseur, this TV caters to your every need.",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 204,
    sub_sub_category: null,
    brand_name: 219,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "23999.0",
    variant_id: "7097",
    variant_name:
      "Xiaomi A series 108 cm (43 inch) Full HD LED Smart Google TV 2023 Edition with FHD | Dolby Audio | DTS : HD | DTS Virtual : X | Vivid Picture Engine",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/b031d78e4c19876c45c0433541510897600x60085.webp",
    stock_sataus: "In-stock",
  },
  {
    id: 3831,
    Meta_Title: "",
    Meta_Description: "",
    Meta_Keyword: "",
    bar_code: "4265063303648",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/barcode_images/barcode_unique_no_kKpyB9q.png",
    title: "Xiaomi Smart TV X Series",
    HSN: "85287217",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 10.0,
    mrp: 44999.0,
    price: 32999.0,
    discount_percent: 26.67,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/0ed7fd8f25c19377476cdc51b464e35d600x60085.webp",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "xiaomi-smart-tv-x-series",
    lastedit_date: "2024-07-05T13:32:24.306197",
    overview: "",
    videos: "",
    description:
      "The Xiaomi X Series TV presents an unparalleled home entertainment experience with its 4K clarity, bezel-less design, Dolby Vision, Vivid Picture Engine, extensive colour gamut, MEMC Engine Reality Flow, powerful sound, Google TV integration, Patchwall and Patchwall+ access, optimised performance, and future-ready connectivity. Elevate your entertainment journey with the Xiaomi X Series TV and embark on an extraordinary cinematic adventure within the comforts of your own home.",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 204,
    sub_sub_category: null,
    brand_name: 219,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "32999.0",
    variant_id: "7094",
    variant_name:
      "Xiaomi X Series 125 cm (50 inch) Ultra HD (4K) LED Smart Google TV 2023 Edition with 4K Dolby Vision | HDR 10 | Dolby Audio |,DTS X | DTS Virtual: X | Vivid Picture Engine",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/f292eae10c29ca39ad756bff57394d55600x60085.webp",
    stock_sataus: "In-stock",
  },
  {
    id: 3633,
    Meta_Title:
      "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
    Meta_Description:
      "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
    Meta_Keyword:
      "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
    bar_code: "4140215248760",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_IEc7TEy_JWrIoKT.png",
    title:
      "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
    HSN: "85171290",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: "",
    price: "",
    discount_percent: 0,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_48_7atvVS4_rioWeSp.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "xiaomi-oled-vision-4k-ultra-hd-smart-android-tv-with-dolby-vision-iq-and-dolby-atmos",
    lastedit_date: "2023-07-18T20:32:16.984333",
    overview:
      '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/x1.png" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/x2.png" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/x3.png" alt="" /></p>',
    videos: "<p>None</p>",
    description:
      "Xiaomi OLED Vision 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 204,
    sub_sub_category: null,
    brand_name: 219,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "",
    variant_id: "6036",
    variant_name:
      "Xiaomi OLED Vision 138.8 cm (55 inches) 4K Ultra HD Smart Android TV with Dolby Vision IQ and Dolby Atmos(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T160657.jpg",
    stock_sataus: "Out-stock",
  },
  {
    id: 3632,
    Meta_Title: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
    Meta_Description: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
    Meta_Keyword: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
    bar_code: "6115252381044",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_6d1DFrD_k7Gl8rS.png",
    title: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
    HSN: "8517",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 52900.0,
    price: 29990.0,
    discount_percent: 43.31,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_33_McTKKUa_vrB154M.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "samsung-ultra-hd-4k-led-smart-tizen-tv",
    lastedit_date: "2023-07-18T20:32:24.062818",
    overview: "",
    videos: "",
    description: "SAMSUNG Ultra HD (4K) LED Smart Tizen TV ",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 202,
    sub_sub_category: null,
    brand_name: 220,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "29990.0",
    variant_id: "6035",
    variant_name:
      "Samsung Crystal 4K 108 cm (43 inch) Ultra HD (4K) LED Smart Tizen TV(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T164044.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3631,
    Meta_Title: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
    Meta_Description: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
    Meta_Keyword: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
    bar_code: "1343158890451",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_VpD2SKL_5GwuQEX.png",
    title: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
    HSN: "8517",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 104900.0,
    price: 104900.0,
    discount_percent: 0.0,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_25_LPj8gOp.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "samsung-series-7-ultra-hd-4k-led-smart-tizen-tv",
    lastedit_date: "2023-07-18T20:32:29.988429",
    overview: "",
    videos: "",
    description: "SAMSUNG Series 7 Ultra HD (4K) LED Smart Tizen TV",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 202,
    sub_sub_category: null,
    brand_name: 220,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "104900.0",
    variant_id: "6034",
    variant_name:
      "SAMSUNG Series 7 138 cm (55 inch) Ultra HD (4K) LED Smart Tizen TV(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T164636.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3630,
    Meta_Title: "SAMSUNG QLED Ultra HD (4K) Smart TV",
    Meta_Description: "SAMSUNG QLED Ultra HD (4K) Smart TV",
    Meta_Keyword: "SAMSUNG QLED Ultra HD (4K) Smart TV",
    bar_code: "3793320092080",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_gNQOJko_ZDbijoj.png",
    title: "SAMSUNG QLED Ultra HD (4K) Smart TV",
    HSN: "8517",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 144900.0,
    price: 87990.0,
    discount_percent: 39.28,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_80_Xu1uVtO.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "samsung-qled-ultra-hd-4k-smart-tv",
    lastedit_date: "2023-07-18T20:32:36.615786",
    overview: "",
    videos: "",
    description: "SAMSUNG QLED Ultra HD (4K) Smart TV",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 202,
    sub_sub_category: null,
    brand_name: 220,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "87990.0",
    variant_id: "6033",
    variant_name:
      "SAMSUNG The Frame 138 cm (55 inch) QLED Ultra HD (4K) Smart Tizen TV with Matte Display(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T165736.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3628,
    Meta_Title: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
    Meta_Description: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
    Meta_Keyword: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
    bar_code: "6425524470452",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_M4et2x6_KeeiDyE.png",
    title: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
    HSN: "8517",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 24900.0,
    price: 22499.0,
    discount_percent: 9.64,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_14_kfgT0yF_yxoGnXk_FjaUJDL.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "samsung-n4200-hd-ready-led-smart-tizen-tv",
    lastedit_date: "2023-07-18T20:32:43.025277",
    overview: "",
    videos: "",
    description: "SAMSUNG N4200 HD Ready LED Smart Tizen TV",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 202,
    sub_sub_category: null,
    brand_name: 220,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "22499.0",
    variant_id: "6031",
    variant_name:
      "SAMSUNG N4200 80 cm (32 inch) HD Ready LED Smart Tizen TV(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T170731.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3626,
    Meta_Title: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
    Meta_Description: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
    Meta_Keyword: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
    bar_code: "3509069664842",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_BXdVBdT_WRtndCS.png",
    title: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
    HSN: "8517",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 241900.0,
    price: 241900.0,
    discount_percent: 0.0,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_21_c6s7gVc_OR76doL.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "samsung-ultra-hd-4k-led-smart-tizen-tv",
    lastedit_date: "2023-07-18T20:32:49.212175",
    overview: "",
    videos: "",
    description: "SAMSUNG  Ultra HD (4K) LED Smart Tizen TV",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 202,
    sub_sub_category: null,
    brand_name: 220,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "241900.0",
    variant_id: "6029",
    variant_name:
      "SAMSUNG 138 cm (55 inch) Ultra HD (4K) LED Smart Tizen TV9( Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T171400.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3624,
    Meta_Title:
      "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    Meta_Description:
      "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    Meta_Keyword:
      "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    bar_code: "2652051842429",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_e51PxNa_oTlqad1.png",
    title:
      "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    HSN: "8525",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 47999.0,
    price: 32999.0,
    discount_percent: 31.25,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_64_SLKn2sw_vwmI0AK.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "motorola-zx3-ultra-hd-4k-led-smart-android-tv-with-dolby-atmos-and-dolby-vision",
    lastedit_date: "2023-07-18T20:32:56.106602",
    overview: "None",
    videos: "None",
    description:
      "MOTOROLA ZX3 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 201,
    sub_sub_category: null,
    brand_name: 228,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "32999.0",
    variant_id: "6027",
    variant_name:
      "MOTOROLA ZX3 108 cm (43 inch) Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision (Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T171953.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3623,
    Meta_Title:
      "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    Meta_Description:
      "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    Meta_Keyword:
      "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    bar_code: "3300625608733",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_Ol0xRcA_jO6zsg3.png",
    title:
      "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    HSN: "8525",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 46050.0,
    price: 30999.0,
    discount_percent: 32.68,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_75_F2q7Dxv_qzpk6Hq.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "motorola-zx-ultra-hd-4k-led-smart-android-tv-with-wireless-gamepad",
    lastedit_date: "2023-07-18T20:33:02.309223",
    overview: "None",
    videos: "None",
    description:
      "MOTOROLA ZX Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 201,
    sub_sub_category: null,
    brand_name: 228,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "30999.0",
    variant_id: "6026",
    variant_name:
      "MOTOROLA ZX 109 cm (43 inch) Ultra HD (4K) LED Smart Android TV with Wireless Gamepad(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T172639.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3621,
    Meta_Title:
      "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    Meta_Description:
      "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    Meta_Keyword:
      "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    bar_code: "8461265591641",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_beumY8t_9ZEWNWy.png",
    title:
      "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    HSN: "8525",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 61999.0,
    price: 45999.0,
    discount_percent: 25.81,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_68_5ASTNJH_mXJIBEr.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "motorola-zx-pro-ultra-hd-4k-led-smart-android-tv-with-wireless-gamepad",
    lastedit_date: "2023-07-18T20:33:08.968210",
    overview: "None",
    videos: "None",
    description:
      "MOTOROLA ZX Pro Ultra HD (4K) LED Smart Android TV with Wireless Gamepad",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 201,
    sub_sub_category: null,
    brand_name: 228,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "45999.0",
    variant_id: "6024",
    variant_name:
      "MOTOROLA ZX Pro 139 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Wireless Gamepad (Black) ",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T173254.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3620,
    Meta_Title:
      "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    Meta_Description:
      "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    Meta_Keyword:
      "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    bar_code: "5737776419518",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_Q1UtCKk_xMv6fXK.png",
    title:
      "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    HSN: "8525",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 59999.0,
    price: 48999.0,
    discount_percent: 18.33,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_71_H6vPH6q_up8Tz0J.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "motorola-revou-2-ultra-hd-4k-led-smart-android-tv-with-dolby-atmos-and-dolby-vision",
    lastedit_date: "2023-07-18T20:33:16.056956",
    overview: "None",
    videos: "None",
    description:
      "MOTOROLA Revou 2 Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 201,
    sub_sub_category: null,
    brand_name: 228,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "48999.0",
    variant_id: "6023",
    variant_name:
      "MOTOROLA Revou 139 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Dolby Atmos and Dolby Vision (Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T173834.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3618,
    Meta_Title:
      "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
    Meta_Description:
      "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
    Meta_Keyword:
      "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
    bar_code: "8881620210343",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_wTXuupU_y5WYbu3.png",
    title:
      "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
    HSN: "85171290",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: "",
    price: "",
    discount_percent: 0,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_52_qKu0lVp_P3cd76K.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "mi-q1-qled-ultra-hd-4k-smart-android-tv-dolby-vision-30w-dolby-audio",
    lastedit_date: "2023-07-18T20:33:22.383765",
    overview: "None",
    videos: "None",
    description:
      "Mi Q1 QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 199,
    sub_sub_category: null,
    brand_name: 237,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "",
    variant_id: "6021",
    variant_name:
      "Mi Q1 138.8 cm (55 inch) QLED Ultra HD (4K) Smart Android TV Dolby Vision & 30W Dolby Audio(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T174342.jpg",
    stock_sataus: "Out-stock",
  },
  {
    id: 3617,
    Meta_Title:
      "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
    Meta_Description:
      "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
    Meta_Keyword:
      "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
    bar_code: "3577541452423",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_YCNDzcF_SJgAQoa.png",
    title: "Mi TV 5X Series",
    HSN: "85171290",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 69999.0,
    price: 44999.0,
    discount_percent: 35.71,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_41_vh3LxjK_rv4AFSL.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "mi-tv-5x-series",
    lastedit_date: "2023-07-18T20:33:29.642915",
    overview: "",
    videos: "",
    description:
      "Mi 5X Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 199,
    sub_sub_category: null,
    brand_name: 237,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "44999.0",
    variant_id: "6020",
    variant_name:
      "Mi 5X 138.8 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Dolby Vision & 40W Dolby Atmos(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T175538.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3616,
    Meta_Title: "Mi 4C HD Ready LED Smart Android TV",
    Meta_Description: "Mi 4C HD Ready LED Smart Android TV",
    Meta_Keyword: "Mi 4C HD Ready LED Smart Android TV",
    bar_code: "8017413882293",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_i6RlIpV_MHrq9sN.png",
    title: "Mi 4C HD Ready LED Smart Android TV",
    HSN: "85171290",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: "",
    price: "",
    discount_percent: 0,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_60_SHyUJB8.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "mi-4c-hd-ready-led-smart-android-tv",
    lastedit_date: "2023-07-18T20:33:33.581837",
    overview: "None",
    videos: "None",
    description: "Mi 4C HD Ready LED Smart Android TV",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 199,
    sub_sub_category: null,
    brand_name: 237,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "",
    variant_id: "6019",
    variant_name: "Mi 4C 80 cm (32 inch) HD Ready LED Smart Android TV(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-21T190331.jpg",
    stock_sataus: "Out-stock",
  },
  {
    id: 3614,
    Meta_Title: "LG Ultra HD (4K) LED Smart WebOS TV",
    Meta_Description: "LG Ultra HD (4K) LED Smart WebOS TV",
    Meta_Keyword: "LG Ultra HD (4K) LED Smart WebOS TV",
    bar_code: "3022428314801",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_UABtZzb_JD2Tuwu.png",
    title: "LG Ultra HD (4K) LED Smart WebOS TV",
    HSN: "8473",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 49990.0,
    price: 30490.0,
    discount_percent: 39.01,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_20_p6dTZFX_jMOkrgR_iOaj5O6.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "lg-ultra-hd-4k-led-smart-webos-tv",
    lastedit_date: "2023-07-18T20:34:01.942784",
    overview: "None",
    videos: "None",
    description: "LG Ultra HD (4K) LED Smart WebOS TV",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 184,
    sub_sub_category: null,
    brand_name: 238,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "30490.0",
    variant_id: "6017",
    variant_name:
      "LG UQ7500 108 cm (43 inch) Ultra HD (4K) LED Smart WebOS TV 2022 Edition(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T095858.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3613,
    Meta_Title: "LG OLED Ultra HD (4K) Smart WebOS TV",
    Meta_Description: "LG OLED Ultra HD (4K) Smart WebOS TV",
    Meta_Keyword: "LG OLED Ultra HD (4K) Smart WebOS TV",
    bar_code: "1699144862248",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_y4JoQl0_pZZgfSz.png",
    title: "LG OLED Ultra HD (4K) Smart WebOS TV",
    HSN: "8473",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 109990.0,
    price: 74990.0,
    discount_percent: 31.82,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_11_UBqstEs_fg8nLLw.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "lg-oled-ultra-hd-4k-smart-webos-tv",
    lastedit_date: "2023-07-18T20:34:08.252786",
    overview: "None",
    videos: "None",
    description: "LG OLED Ultra HD (4K) Smart WebOS TV",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 184,
    sub_sub_category: null,
    brand_name: 238,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "74990.0",
    variant_id: "6016",
    variant_name:
      "LG 121 cm (48 inch) OLED Ultra HD (4K) Smart WebOS TV(Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T100826.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3611,
    Meta_Title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
    Meta_Description:
      "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
    Meta_Keyword: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
    bar_code: "4548825373115",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_bcJirRc_smLFals.png",
    title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
    HSN: "8473",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 61990.0,
    price: 39990.0,
    discount_percent: 35.49,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_8_aNEfIsq_gva6jUS.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "lg-nanocell-ultra-hd-4k-led-smart-webos-tv-2022-edition",
    lastedit_date: "2023-07-18T20:34:15.045705",
    overview:
      '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/1a.avif" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/2a.avif" alt="" /></p>',
    videos: "<p>None</p>",
    description: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV 2022 Edition",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 184,
    sub_sub_category: null,
    brand_name: 238,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "39990.0",
    variant_id: "6014",
    variant_name:
      "LG Nanocell 108 cm (43 inch) Ultra HD (4K) LED Smart WebOS TV 2022 Edition (Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T101455.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3610,
    Meta_Title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
    Meta_Description: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
    Meta_Keyword: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
    bar_code: "1751124557008",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_rHAnxeO_GyEh3BZ.png",
    title: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
    HSN: "8473",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 129990.0,
    price: 59990.0,
    discount_percent: 53.85,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_27_lGFxi7M_TNhAKTO.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "lg-nanocell-ultra-hd-4k-led-smart-webos-tv",
    lastedit_date: "2023-07-18T20:34:21.151928",
    overview:
      '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/1_S7hmdJR.jpg" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/2_aXl0Nyf.jpg" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/3_xZabGkd.webp" alt="" /></p>',
    videos: "<p>None</p>",
    description: "LG Nanocell Ultra HD (4K) LED Smart WebOS TV",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 184,
    sub_sub_category: null,
    brand_name: 238,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "59990.0",
    variant_id: "6013",
    variant_name:
      "LG Nanocell 139 cm (55 inch) Ultra HD (4K) LED Smart WebOS TV (Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T102154.jpg",
    stock_sataus: "In-stock",
  },
  {
    id: 3608,
    Meta_Title: "LG Full HD LED Smart WebOS TV",
    Meta_Description: "LG Full HD LED Smart WebOS TV",
    Meta_Keyword: "LG Full HD LED Smart WebOS TV",
    bar_code: "9999249122431",
    bar_code_image:
      "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_UsgZPMw_VLCv8Yi.png",
    title: "LG Full HD LED Smart WebOS TV",
    HSN: "8473",
    sgst: 0.0,
    cgst: 0.0,
    igst: 0.0,
    quantity: 100.0,
    mrp: 40990.0,
    price: 28990.0,
    discount_percent: 29.28,
    image:
      "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_16_mOGGoug_xbn8Xcz.jpg",
    is_wallet: false,
    is_bestseller: false,
    is_active_for_user: true,
    is_active_return: false,
    is_active_replacement: false,
    arriving_soon: false,
    show_for_user: true,
    admin_permission: "Approved",
    slug: "lg-full-hd-led-smart-webos-tv",
    lastedit_date: "2023-07-18T20:34:24.937507",
    overview:
      '<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/1_xTXhWn1.webp" alt="" /></p>\n<p><img src="https://aaraerp.s3.amazonaws.com/media/document_files/2_dDIVqzZ.webp" alt="" />None</p>',
    videos: "<p>None</p>",
    description: "LG Full HD LED Smart WebOS TV",
    youtube_videos: null,
    store_id: 1,
    main_category: 25,
    sub_category: 184,
    sub_sub_category: null,
    brand_name: 238,
    permission: 1,
    frequently_bought_together: [],
    whishlist_status: "No",
    add_to_cart_status: "No",
    actual_price: "28990.0",
    variant_id: "6011",
    variant_name:
      "LG 108 cm (43 inch) Full HD LED Smart WebOS TV(Ceramic Black)",
    variant_image:
      "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_-_2023-03-22T102937.jpg",
    stock_sataus: "In-stock",
  },
];

const TvElectronics = () => {
  const boxRef = useRef(null);

  // ⭐ Auto-scroll every 4 seconds (Left direction + infinite loop)
  useEffect(() => {
    if (!product_deatils.length) return;

    const interval = setInterval(() => {
      const box = boxRef.current;
      if (!box) return;

      // Start → End loop logic
      if (box.scrollLeft <= 0) {
        box.scrollLeft = box.scrollWidth; // jump to end
      }

      box.scrollLeft -= 250; // LEFT direction scroll
    }, 4000);

    return () => clearInterval(interval);
  }, [product_deatils.length]);

  // ⭐ Manual scroll left
  const scrollLeft = () => {
    const box = boxRef.current;
    if (!box) return;

    if (box.scrollLeft <= 0) {
      box.scrollLeft = box.scrollWidth;
    } else {
      box.scrollLeft -= 250;
    }
  };

  // ⭐ Manual scroll right
  const scrollRight = () => {
    const box = boxRef.current;
    if (!box) return;

    const maxScroll = box.scrollWidth - box.clientWidth;

    if (box.scrollLeft >= maxScroll - 5) {
      box.scrollLeft = 0;
    } else {
      box.scrollLeft += 250;
    }
  };

  return (
    <>
      <div className="w-full bg-white rounded-lg shadow p-3 grid grid-cols-1 lg:grid-cols-[72%_28%] gap-4">

        {/* RIGHT SECTION CONTENT (NOW ON LEFT SIDE) */}
        <div className="relative">

          {/* TOP TITLE ROW */}
          <div className="flex items-center justify-between h-10 bg-gray-300 px-3 mb-2 rounded">
            <h2 className="text-xl font-semibold text-gray-800">Tv & Electronics</h2>

            <button className="text-blue-600 font-medium hover:underline">
              See All
            </button>
          </div>

          {/* LEFT ARROW BUTTON */}
          <button
            onClick={scrollLeft}
            className="hidden lg:flex absolute left-0 top-[55%] -translate-y-1/2 
            bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
          >
            ◀
          </button>

          {/* RIGHT ARROW BUTTON */}
          <button
            onClick={scrollRight}
            className="hidden lg:flex absolute right-0 top-[55%] -translate-y-1/2 
            bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
          >
            ▶
          </button>

          {/* SCROLLABLE CARD ROW */}
          <div
            ref={boxRef}
            className="flex gap-4 overflow-x-hidden scroll-smooth py-2 px-1"
          >
            {product_deatils.map((item) => (
              <div
                key={item.id}
                className="
                  min-w-[220px]
                  bg-gradient-to-br from-white to-gray-50
                  rounded-xl p-4
                  shadow-[0_5px_15px_rgba(0,0,0,0.15)]
                  hover:shadow-[0_10px_25px_rgba(0,0,0,0.20)]
                  hover:-translate-y-1
                  transition-all duration-300
                  border border-gray-200
                "
              >
                <img
                  src={item.variant_image}
                  alt={item.title}
                  className="
                    w-full h-36 object-contain rounded-lg
                    bg-white shadow-inner
                  "
                />

                <h3 className="text-[14px] font-semibold mt-2 text-gray-900 leading-tight line-clamp-2">
                  {item.variant_name}
                </h3>

                <p
                  className={`mt-2 text-[13px] font-semibold ${
                    item.stock_sataus === "In-stock"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {item.stock_sataus}
                </p>

                <span className="text-lg font-bold text-black mt-1 block">
                  ₹{item.price}
                </span>

                <div className="flex items-center gap-2 text-xs mt-1">
                  <span className="line-through text-gray-500">₹{item.mrp}</span>
                  <span className="text-green-600 font-semibold">
                    {item.discount_percent}% Off
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE NOW MOVED TO RIGHT SIDE */}
        <div className="w-full h-full">
          <img
            src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/tv_3PbwT80_1.jpg"
            alt="side-banner"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
    </>
  );
};

export default TvElectronics;
