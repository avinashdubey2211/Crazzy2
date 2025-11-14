

// import React, { useRef, useEffect } from "react";

// const Computer = () => {
//   const boxRef = useRef(null);


//   const product_deatils = [
//     {
//       id: 3507,
//       Meta_Title: "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
//       Meta_Description:
//         "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
//       Meta_Keyword: "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
//       bar_code: "9677113225814",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_syKIrJn_sK3wKu4.png",
//       title: "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 11999.0,
//       price: 11999.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_GxDJrvC_WqFiGOn.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "jbl-flip-essential-ipx7-waterproof-16-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:29:17.028809",
//       overview: "None",
//       videos: "None",
//       description:
//         "Carry your party with you wherever you go with this JBL Bluetooth speaker. Packed with a number of impressive features, including 10 hours of playback time, a waterproof design and Bluetooth connectivity, this speaker ensures a seamless streaming experience.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 241,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "11999.0",
//       variant_id: "5842",
//       variant_name:
//         "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_GxDJrvC_PqU2pBX.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3506,
//       Meta_Title: "boAt Stone 350 10 W Bluetooth Speaker",
//       Meta_Description: "boAt Stone 350 10 W Bluetooth Speaker",
//       Meta_Keyword: "boAt Stone 350 10 W Bluetooth Speaker",
//       bar_code: "7797249693317",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_QJhgbkb_baGYFXF.png",
//       title: "boAt Stone 350 10 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 3490.0,
//       price: 3490.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_27_fCnB8LM_3t6x02W.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "boat-stone-350-10-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:29:24.216777",
//       overview: "",
//       videos: "",
//       description:
//         "Its time to enjoy a seamless playback experience courtesy boAt Stone 350 10W portable wireless speaker. The speaker comes equipped with 1.96 dynamic drivers for an immersive stereo experience. It supports instant wireless connectivity with Bluetooth v5.0. The speaker pumps out nonstop audio for up to 12 hours on a single full charge. Apart from the wireless connectivity it comes equipped with the provision for AUX and TF Card connectivity as well. Its a cylindrical construct and an IPX7 rated water resistance for a carefree listening time and easy portability. Immerse into the realm of Nirvana wherever you go, with boAt Stone 350. The speaker also supports TWS feature meaning you can connect two Stone 350s and forge them into one for a bigger impact.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 242,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "3490.0",
//       variant_id: "5841",
//       variant_name: "boAt Stone 350 10 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_27_fCnB8LM_ARgkgGr.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3505,
//       Meta_Title:
//         " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
//       Meta_Description:
//         " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
//       Meta_Keyword:
//         " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
//       bar_code: "1294416166392",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_m60oACz_jRBD24H.png",
//       title:
//         " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: "",
//       price: "",
//       discount_percent: 0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_CcYlM31_H1Z0o3W.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "samsung-mx-t40xl-300-w-with-bass-booster-bluetooth-party-speaker-with-led-party-lights-300-w-bluetooth-home-theatre",
//       lastedit_date: "2023-07-18T20:29:35.367572",
//       overview: "",
//       videos: "",
//       description: "N/A",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 220,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "",
//       variant_id: "5840",
//       variant_name:
//         "SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_CcYlM31_PlEZ9NZ.jpg",
//       stock_sataus: "Out-stock",
//     },
//     {
//       id: 3504,
//       Meta_Title: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
//       Meta_Description: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
//       Meta_Keyword: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
//       bar_code: "6907521658946",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_dgSIl9T_rSg8KXT.png",
//       title: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 2999.0,
//       price: 2999.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_23_K2Amgak_KOLZKGg.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "jbl-go-ultra-portable-31-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:29:08.518327",
//       overview: "None",
//       videos: "None",
//       description:
//         "You can listen to your favourite songs in high quality with the JBL Go Essential Portable Bluetooth Speaker. With up to 5 hours of playtime on a single charge, this speaker delivers an uninterrupted audio experience. As this speaker boasts an IPX7-rated waterproof design, so you can carry it wherever you want, whether in a pool or a park. In addition, thanks to its Bluetooth 4.2 connectivity, this speaker lets you conveniently stream a wide range of songs from your tablet, phone, or any other Bluetooth-enabled device.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 241,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "2999.0",
//       variant_id: "5839",
//       variant_name: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_23_K2Amgak_D0b6T9Q.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3503,
//       Meta_Title:
//         "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
//       Meta_Description:
//         "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
//       Meta_Keyword:
//         "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
//       bar_code: "5752825185572",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_DOa2UJJ_exoREXC.png",
//       title:
//         "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 4990.0,
//       price: 4990.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_78_WCL4Bfc_BXhKogk_3eFkHDK.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "lg-lk72b-deep-bass-bluetooth-usb-sd-card-and-fm-radio-40-w-bluetooth-home-theatre",
//       lastedit_date: "2023-07-18T20:29:02.282808",
//       overview: "<p>None</p>",
//       videos: "<p>None</p>",
//       description:
//         "Listen to what you love with the LG LK72B speaker system and experience the goodness of deeper bass and richer vocals. These speakers feature an Advanced EQ and a Specially Designed Remote Control which will help you customise the bass of your audio. ",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 207,
//       sub_sub_category: null,
//       brand_name: 238,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "4990.0",
//       variant_id: "5838",
//       variant_name: "LG LK72B, Deep Bass, Bluetooth (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_78_WCL4Bfc_BXhKogk_JUqvCHG.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3502,
//       Meta_Title:
//         "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
//       Meta_Description:
//         "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
//       Meta_Keyword:
//         "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
//       bar_code: "5601127977258",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_z2Dp5Qm_neWRTt3.png",
//       title:
//         "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 17990.0,
//       price: 17990.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_81_RIPu3Y8.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "lg-ok55-karaoke-playback-dj-effect-dj-pad-party-lighting-party-speaker-500-w-bluetooth-party-speaker",
//       lastedit_date: "2023-07-18T20:28:54.174597",
//       overview: "<p>None</p>",
//       videos: "<p>None</p>",
//       description:
//         "A good music speaker is a quality investment, especially if you\u2019re the kind that wants an immersive audio experience. Pump up the energy in your parties with this LG speaker. It comes loaded with features like Pro DJ, Karaoke Star, and lots more. Become the DJ of your party by looping parts of a track just by pushing a button and add various sound effects by turning the jog wheel. Karaoke Star lets you suppress the vocals of any track that you want to sing along to and also lets you change the key according to the range of the singer.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 238,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "17990.0",
//       variant_id: "5837",
//       variant_name: "Party Speaker 500 W Bluetooth Party Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_81_L7ZCPbw.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3501,
//       Meta_Title:
//         "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
//       Meta_Description:
//         "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
//       Meta_Keyword:
//         "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
//       bar_code: "9178050390998",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_TYHkt6y_GX98KvF.png",
//       title:
//         "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 34990.0,
//       price: 34990.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_16_AaonoR2_c1V97xS.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "lg-xboom-rp4g-360-sound-emotive-360-mood-lighting-10-hour-playtime-dj-effects-bluetooth-party-speaker",
//       lastedit_date: "2023-07-18T20:28:47.656298",
//       overview: "None",
//       videos: "None",
//       description: "nan",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 238,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "34990.0",
//       variant_id: "5836",
//       variant_name: "DJ Effects Bluetooth Party Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_16_AaonoR2_k259KMh.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3500,
//       Meta_Title: "Noise Zest 5 W Bluetooth Speaker",
//       Meta_Description: "Noise Zest 5 W Bluetooth Speaker",
//       Meta_Keyword: "Noise Zest 5 W Bluetooth Speaker",
//       bar_code: "3835308968601",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_Ij1yeyk_wLhDZRd.png",
//       title: "Noise Zest 5 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 2999.0,
//       price: 2999.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_39_fn4jptN_9dCE92p_zdZuCXA_17oUj2w_PJuI4eB.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "noise-zest-5-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:28:40.479423",
//       overview: "",
//       videos: "",
//       description:
//         "Are you ready for amplified entertainment? Introducing Noise Zest 5W speaker with TWS mode, multi-playing mode (auxiliary and Bluetooth), 8-hour playtime, voice assistant support and an IPX7 waterproof rating, so it\u2019s ready for whatever you are up to.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 240,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "2999.0",
//       variant_id: "5835",
//       variant_name: "Noise Zest 5 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_39_fn4jptN_9dCE92p_zdZuCXA_17oUj2w_nlIPIpU.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3499,
//       Meta_Title: "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
//       Meta_Description:
//         "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
//       Meta_Keyword:
//         "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
//       bar_code: "2826382152964",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_BNlgfjb_MSIAaPt.png",
//       title: "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 2499.0,
//       price: 2499.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_43_4hVW82A_PpWfQ7O_MLeGgTA.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "portronics-phonic-portable-wireless-15-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:28:33.532716",
//       overview: "<p>None</p>",
//       videos: "<p>None</p>",
//       description:
//         "Finding the right one is always a task isn\u2019t it! And this stands true even for something like a speaker which is mostly meant for entertainment purposes. The purposes could vary, since the segment has undergone drastic changes for at least the features part if not the intrinsic function of the gadget segment. People now prefer portability and powerful output over sturdy designs, and this is why it has become imperative to come out with intelligent and innovative gadgets. Portronics has come up with Phonic which is a 15W wireless bluetooth speaker with in-built mic and much more elevated features. Phonic has wide compatibility and the best part being its compact and aesthetic design which not only works efficiently but is also space efficient. You can choose this smart, sleek and durable 15W bluetooth speaker for a flawless listening experience and an enriching output in the long run. And if you are a multitasker, then Phonic will be of great help. With its in-built mic, taking calls remotely will not be a hassle anymore! Make Phonic an intrinsic part of your gadget collection, and enjoy music SIMPLY!",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 239,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "2499.0",
//       variant_id: "5834",
//       variant_name:
//         "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker (Green)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_43_4hVW82A_PpWfQ7O_kU62o8o.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3498,
//       Meta_Title:
//         "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
//       Meta_Description:
//         "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
//       Meta_Keyword:
//         "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
//       bar_code: "4169947815873",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_OvUQ13e_tZfhc9a.png",
//       title: "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 1499.0,
//       price: 1499.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_OmzeABn_AOHrlHQ.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "realme-pocket-speaker-with-bass-radiator-3-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:28:26.026183",
//       overview: "",
//       videos: "",
//       description:
//         "Wireless mobile phone speaker, serves multiple purposes! Take phone calls on the speaker with loud volume and clarity or have it be your remote shutter! Take that perfect selfie with a touch of a button! No more hassle with selfie-sticks. While small in size, for maximum portability, it gets very loud with quality sound, allowing you to enjoy listening to the radio or your favorite mp3 collection, at home, at the office or wherever you are. With Hands free Stereo Headset with remote Basic hands free functionality with answer/end button. On phones with MP3 capability, listen in stereo Send/End key on headset allows users to place receive and end calls without touching the phone. Simply press the button on the headset and start talking.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 221,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "1499.0",
//       variant_id: "5833",
//       variant_name:
//         "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_OmzeABn_Tu1TdX8.jpg",
//       stock_sataus: "In-stock",
//     },
//   ];

//   // ⭐ Auto Scroll Every 5 Seconds (Left → Right → Loop)
//   useEffect(() => {
//     if (!product_deatils.length) return;

//     const interval = setInterval(() => {
//       const box = boxRef.current;
//       if (!box) return;

//       const maxScroll = box.scrollWidth - box.clientWidth;

//       // END → jump to start
//       if (box.scrollLeft >= maxScroll - 5) {
//         box.scrollLeft = 0;
//       } else {
//         box.scrollLeft += 250;
//       }
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [product_deatils.length]);

//   // ⭐ Manual Scroll Buttons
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
//       box.scrollLeft = 0;
//     } else {
//       box.scrollLeft += 250;
//     }
//   };

//   return (
//     <div className="w-full bg-white rounded-lg shadow p-3 grid grid-cols-1 lg:grid-cols-[28%_72%] gap-4">
//       {/* LEFT SECTION IMAGE */}
//       <div className="w-full h-full">
//         <img
//           src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/computer-and-speaker_OpTRCiD.jpg"
//           alt="side-banner"
//           className="w-full h-full object-cover rounded-lg"
//         />
//       </div>

//       {/* RIGHT SECTION */}
//       <div className="relative">
//         {/* TOP TITLE ROW */}
//         <div className="flex items-center justify-between px-2 mb-2">
//           <h2 className="text-xl font-semibold text-gray-800">
//             Laptop & Accessories
//           </h2>

//           <button className="text-blue-600 font-medium hover:underline">
//             See All
//           </button>
//         </div>

//         {/* LEFT ARROW */}
//         <button
//           onClick={scrollLeft}
//           className="hidden lg:flex absolute left-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//         >
//           ◀
//         </button>

//         {/* RIGHT ARROW */}
//         <button
//           onClick={scrollRight}
//           className="hidden lg:flex absolute right-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//         >
//           ▶
//         </button>

//         {/* CARD SCROLLER */}
//         <div
//           ref={boxRef}
//           className="flex gap-4 overflow-x-auto scroll-smooth py-2 px-1 scrollbar-hide"
//         >
//           {product_deatils.map((item) => (
//             <div
//               key={item.id}
//               className="
//       min-w-[220px]
//       rounded-xl
//       p-4
//       bg-gradient-to-br from-[#f8fbff] via-[#eef3ff] to-[#e3eaff]
//       shadow-[0_4px_14px_rgba(0,0,0,0.08)]
//       hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)]
//       hover:-translate-y-1
//       transition-all duration-300
//       border border-[#dbe3ff]
//     "
//             >
//               <img
//                 src={item.variant_image}
//                 alt={item.title}
//                 className="w-full h-36 object-contain rounded-lg bg-white shadow-inner"
//               />

//               <h3 className="text-[14px] font-bold mt-2 text-gray-900 leading-tight line-clamp-2">
//                 {item.variant_name}
//               </h3>

//               <p
//                 className={`mt-2 text-[13px] font-semibold ${
//                   item.stock_sataus === "In-stock"
//                     ? "text-green-600"
//                     : "text-red-500"
//                 }`}
//               >
//                 {item.stock_sataus}
//               </p>

//               <span className="text-lg font-extrabold text-gray-900 mt-1 block">
//                 ₹{item.price}
//               </span>

//               <div className="flex items-center gap-2 text-xs mt-1">
//                 <span className="line-through text-gray-500">₹{item.mrp}</span>
//                 <span className="text-green-600 font-semibold">
//                   {item.discount_percent}% Off
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Computer;





// import React, { useRef, useEffect } from "react";

// const Computer = () => {
//   const boxRef = useRef(null);

//   const product_deatils = [
//     {
//       id: 3507,
//       Meta_Title: "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
//       Meta_Description:
//         "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
//       Meta_Keyword: "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
//       bar_code: "9677113225814",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_syKIrJn_sK3wKu4.png",
//       title: "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 11999.0,
//       price: 11999.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_GxDJrvC_WqFiGOn.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "jbl-flip-essential-ipx7-waterproof-16-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:29:17.028809",
//       overview: "None",
//       videos: "None",
//       description:
//         "Carry your party with you wherever you go with this JBL Bluetooth speaker. Packed with a number of impressive features, including 10 hours of playback time, a waterproof design and Bluetooth connectivity, this speaker ensures a seamless streaming experience.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 241,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "11999.0",
//       variant_id: "5842",
//       variant_name:
//         "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_GxDJrvC_PqU2pBX.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3506,
//       Meta_Title: "boAt Stone 350 10 W Bluetooth Speaker",
//       Meta_Description: "boAt Stone 350 10 W Bluetooth Speaker",
//       Meta_Keyword: "boAt Stone 350 10 W Bluetooth Speaker",
//       bar_code: "7797249693317",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_QJhgbkb_baGYFXF.png",
//       title: "boAt Stone 350 10 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 3490.0,
//       price: 3490.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_27_fCnB8LM_3t6x02W.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "boat-stone-350-10-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:29:24.216777",
//       overview: "",
//       videos: "",
//       description:
//         "Its time to enjoy a seamless playback experience courtesy boAt Stone 350 10W portable wireless speaker. The speaker comes equipped with 1.96 dynamic drivers for an immersive stereo experience. It supports instant wireless connectivity with Bluetooth v5.0. The speaker pumps out nonstop audio for up to 12 hours on a single full charge. Apart from the wireless connectivity it comes equipped with the provision for AUX and TF Card connectivity as well. Its a cylindrical construct and an IPX7 rated water resistance for a carefree listening time and easy portability. Immerse into the realm of Nirvana wherever you go, with boAt Stone 350. The speaker also supports TWS feature meaning you can connect two Stone 350s and forge them into one for a bigger impact.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 242,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "3490.0",
//       variant_id: "5841",
//       variant_name: "boAt Stone 350 10 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_27_fCnB8LM_ARgkgGr.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3505,
//       Meta_Title:
//         " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
//       Meta_Description:
//         " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
//       Meta_Keyword:
//         " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
//       bar_code: "1294416166392",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_m60oACz_jRBD24H.png",
//       title:
//         " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: "",
//       price: "",
//       discount_percent: 0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_CcYlM31_H1Z0o3W.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "samsung-mx-t40xl-300-w-with-bass-booster-bluetooth-party-speaker-with-led-party-lights-300-w-bluetooth-home-theatre",
//       lastedit_date: "2023-07-18T20:29:35.367572",
//       overview: "",
//       videos: "",
//       description: "N/A",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 220,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "",
//       variant_id: "5840",
//       variant_name:
//         "SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_CcYlM31_PlEZ9NZ.jpg",
//       stock_sataus: "Out-stock",
//     },
//     {
//       id: 3504,
//       Meta_Title: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
//       Meta_Description: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
//       Meta_Keyword: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
//       bar_code: "6907521658946",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_dgSIl9T_rSg8KXT.png",
//       title: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 2999.0,
//       price: 2999.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_23_K2Amgak_KOLZKGg.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "jbl-go-ultra-portable-31-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:29:08.518327",
//       overview: "None",
//       videos: "None",
//       description:
//         "You can listen to your favourite songs in high quality with the JBL Go Essential Portable Bluetooth Speaker. With up to 5 hours of playtime on a single charge, this speaker delivers an uninterrupted audio experience. As this speaker boasts an IPX7-rated waterproof design, so you can carry it wherever you want, whether in a pool or a park. In addition, thanks to its Bluetooth 4.2 connectivity, this speaker lets you conveniently stream a wide range of songs from your tablet, phone, or any other Bluetooth-enabled device.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 241,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "2999.0",
//       variant_id: "5839",
//       variant_name: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_23_K2Amgak_D0b6T9Q.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3503,
//       Meta_Title:
//         "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
//       Meta_Description:
//         "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
//       Meta_Keyword:
//         "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
//       bar_code: "5752825185572",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_DOa2UJJ_exoREXC.png",
//       title:
//         "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 4990.0,
//       price: 4990.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_78_WCL4Bfc_BXhKogk_3eFkHDK.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "lg-lk72b-deep-bass-bluetooth-usb-sd-card-and-fm-radio-40-w-bluetooth-home-theatre",
//       lastedit_date: "2023-07-18T20:29:02.282808",
//       overview: "<p>None</p>",
//       videos: "<p>None</p>",
//       description:
//         "Listen to what you love with the LG LK72B speaker system and experience the goodness of deeper bass and richer vocals. These speakers feature an Advanced EQ and a Specially Designed Remote Control which will help you customise the bass of your audio. ",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 207,
//       sub_sub_category: null,
//       brand_name: 238,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "4990.0",
//       variant_id: "5838",
//       variant_name: "LG LK72B, Deep Bass, Bluetooth (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_78_WCL4Bfc_BXhKogk_JUqvCHG.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3502,
//       Meta_Title:
//         "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
//       Meta_Description:
//         "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
//       Meta_Keyword:
//         "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
//       bar_code: "5601127977258",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_z2Dp5Qm_neWRTt3.png",
//       title:
//         "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 17990.0,
//       price: 17990.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_81_RIPu3Y8.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "lg-ok55-karaoke-playback-dj-effect-dj-pad-party-lighting-party-speaker-500-w-bluetooth-party-speaker",
//       lastedit_date: "2023-07-18T20:28:54.174597",
//       overview: "<p>None</p>",
//       videos: "<p>None</p>",
//       description:
//         "A good music speaker is a quality investment, especially if you\u2019re the kind that wants an immersive audio experience. Pump up the energy in your parties with this LG speaker. It comes loaded with features like Pro DJ, Karaoke Star, and lots more. Become the DJ of your party by looping parts of a track just by pushing a button and add various sound effects by turning the jog wheel. Karaoke Star lets you suppress the vocals of any track that you want to sing along to and also lets you change the key according to the range of the singer.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 238,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "17990.0",
//       variant_id: "5837",
//       variant_name: "Party Speaker 500 W Bluetooth Party Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_81_L7ZCPbw.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3501,
//       Meta_Title:
//         "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
//       Meta_Description:
//         "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
//       Meta_Keyword:
//         "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
//       bar_code: "9178050390998",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_TYHkt6y_GX98KvF.png",
//       title:
//         "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 34990.0,
//       price: 34990.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_16_AaonoR2_c1V97xS.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "lg-xboom-rp4g-360-sound-emotive-360-mood-lighting-10-hour-playtime-dj-effects-bluetooth-party-speaker",
//       lastedit_date: "2023-07-18T20:28:47.656298",
//       overview: "None",
//       videos: "None",
//       description: "nan",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 238,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "34990.0",
//       variant_id: "5836",
//       variant_name: "DJ Effects Bluetooth Party Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_16_AaonoR2_k259KMh.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3500,
//       Meta_Title: "Noise Zest 5 W Bluetooth Speaker",
//       Meta_Description: "Noise Zest 5 W Bluetooth Speaker",
//       Meta_Keyword: "Noise Zest 5 W Bluetooth Speaker",
//       bar_code: "3835308968601",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_Ij1yeyk_wLhDZRd.png",
//       title: "Noise Zest 5 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 2999.0,
//       price: 2999.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_39_fn4jptN_9dCE92p_zdZuCXA_17oUj2w_PJuI4eB.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "noise-zest-5-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:28:40.479423",
//       overview: "",
//       videos: "",
//       description:
//         "Are you ready for amplified entertainment? Introducing Noise Zest 5W speaker with TWS mode, multi-playing mode (auxiliary and Bluetooth), 8-hour playtime, voice assistant support and an IPX7 waterproof rating, so it\u2019s ready for whatever you are up to.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 240,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "2999.0",
//       variant_id: "5835",
//       variant_name: "Noise Zest 5 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_39_fn4jptN_9dCE92p_zdZuCXA_17oUj2w_nlIPIpU.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3499,
//       Meta_Title: "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
//       Meta_Description:
//         "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
//       Meta_Keyword:
//         "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
//       bar_code: "2826382152964",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_BNlgfjb_MSIAaPt.png",
//       title: "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 2499.0,
//       price: 2499.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_43_4hVW82A_PpWfQ7O_MLeGgTA.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "portronics-phonic-portable-wireless-15-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:28:33.532716",
//       overview: "<p>None</p>",
//       videos: "<p>None</p>",
//       description:
//         "Finding the right one is always a task isn\u2019t it! And this stands true even for something like a speaker which is mostly meant for entertainment purposes. The purposes could vary, since the segment has undergone drastic changes for at least the features part if not the intrinsic function of the gadget segment. People now prefer portability and powerful output over sturdy designs, and this is why it has become imperative to come out with intelligent and innovative gadgets. Portronics has come up with Phonic which is a 15W wireless bluetooth speaker with in-built mic and much more elevated features. Phonic has wide compatibility and the best part being its compact and aesthetic design which not only works efficiently but is also space efficient. You can choose this smart, sleek and durable 15W bluetooth speaker for a flawless listening experience and an enriching output in the long run. And if you are a multitasker, then Phonic will be of great help. With its in-built mic, taking calls remotely will not be a hassle anymore! Make Phonic an intrinsic part of your gadget collection, and enjoy music SIMPLY!",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 239,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "2499.0",
//       variant_id: "5834",
//       variant_name:
//         "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker (Green)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_43_4hVW82A_PpWfQ7O_kU62o8o.jpg",
//       stock_sataus: "In-stock",
//     },
//     {
//       id: 3498,
//       Meta_Title:
//         "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
//       Meta_Description:
//         "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
//       Meta_Keyword:
//         "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
//       bar_code: "4169947815873",
//       bar_code_image:
//         "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_OvUQ13e_tZfhc9a.png",
//       title: "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
//       HSN: "986526",
//       sgst: 0.0,
//       cgst: 0.0,
//       igst: 0.0,
//       quantity: 200.0,
//       mrp: 1499.0,
//       price: 1499.0,
//       discount_percent: 0.0,
//       image:
//         "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_OmzeABn_AOHrlHQ.jpg",
//       is_wallet: false,
//       is_bestseller: false,
//       is_active_for_user: true,
//       is_active_return: false,
//       is_active_replacement: false,
//       arriving_soon: false,
//       show_for_user: true,
//       admin_permission: "Approved",
//       slug: "realme-pocket-speaker-with-bass-radiator-3-w-bluetooth-speaker",
//       lastedit_date: "2023-07-18T20:28:26.026183",
//       overview: "",
//       videos: "",
//       description:
//         "Wireless mobile phone speaker, serves multiple purposes! Take phone calls on the speaker with loud volume and clarity or have it be your remote shutter! Take that perfect selfie with a touch of a button! No more hassle with selfie-sticks. While small in size, for maximum portability, it gets very loud with quality sound, allowing you to enjoy listening to the radio or your favorite mp3 collection, at home, at the office or wherever you are. With Hands free Stereo Headset with remote Basic hands free functionality with answer/end button. On phones with MP3 capability, listen in stereo Send/End key on headset allows users to place receive and end calls without touching the phone. Simply press the button on the headset and start talking.",
//       youtube_videos: null,
//       store_id: 1,
//       main_category: 29,
//       sub_category: 206,
//       sub_sub_category: null,
//       brand_name: 221,
//       permission: 1,
//       frequently_bought_together: [],
//       whishlist_status: "No",
//       add_to_cart_status: "No",
//       actual_price: "1499.0",
//       variant_id: "5833",
//       variant_name:
//         "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker (Black)",
//       variant_image:
//         "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_OmzeABn_Tu1TdX8.jpg",
//       stock_sataus: "In-stock",
//     },
//   ];

//   // ⭐ Auto Scroll Every 5 Seconds (Left → Right → Loop)
//   useEffect(() => {
//     if (!product_deatils.length) return;

//     const interval = setInterval(() => {
//       const box = boxRef.current;
//       if (!box) return;

//       const maxScroll = box.scrollWidth - box.clientWidth;

//       // END → jump to start
//       if (box.scrollLeft >= maxScroll - 5) {
//         box.scrollLeft = 0;
//       } else {
//         box.scrollLeft += 250;
//       }
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [product_deatils.length]);

//   // ⭐ Manual Scroll Buttons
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
//       box.scrollLeft = 0;
//     } else {
//       box.scrollLeft += 250;
//     }
//   };

//   return (
//     <div className="w-full bg-white rounded-lg shadow p-3 grid grid-cols-1 lg:grid-cols-[28%_72%] gap-4">
//       {/* LEFT SECTION IMAGE */}
//       <div className="w-full h-full">
//         <img
//           src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/computer-and-speaker_OpTRCiD.jpg"
//           alt="side-banner"
//           className="w-full h-full object-cover rounded-lg"
//         />
//       </div>

//       {/* RIGHT SECTION */}
//       <div className="relative">
//         {/* TOP TITLE ROW */}
//         <div className="flex items-center justify-between px-2 mb-2">
//           <h2 className="text-xl font-semibold text-gray-800">
//             Laptop & Accessories
//           </h2>

//           <button className="text-blue-600 font-medium hover:underline">
//             See All
//           </button>
//         </div>

//         {/* LEFT ARROW */}
//         <button
//           onClick={scrollLeft}
//           className="hidden lg:flex absolute left-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//         >
//           ◀
//         </button>

//         {/* RIGHT ARROW */}
//         <button
//           onClick={scrollRight}
//           className="hidden lg:flex absolute right-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//         >
//           ▶
//         </button>

//         {/* CARD SCROLLER */}
//         <div
//           ref={boxRef}
//           className="flex gap-4 overflow-x-auto scroll-smooth py-2 px-1 scrollbar-hide"
//         >
//           {product_deatils.map((item) => (
//             <div
//               key={item.id}
//               className="
//       min-w-[220px]
//       rounded-xl
//       p-4
//       bg-gradient-to-br from-[#f8fbff] via-[#eef3ff] to-[#e3eaff]
//       shadow-[0_4px_14px_rgba(0,0,0,0.08)]
//       hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)]
//       hover:-translate-y-1
//       transition-all duration-300
//       border border-[#dbe3ff]
//     "
//             >
//               <img
//                 src={item.variant_image}
//                 alt={item.title}
//                 className="w-full h-36 object-contain rounded-lg bg-white shadow-inner"
//               />

//               <h3 className="text-[14px] font-bold mt-2 text-gray-900 leading-tight line-clamp-2">
//                 {item.variant_name}
//               </h3>

//               <p
//                 className={`mt-2 text-[13px] font-semibold ${
//                   item.stock_sataus === "In-stock"
//                     ? "text-green-600"
//                     : "text-red-500"
//                 }`}
//               >
//                 {item.stock_sataus}
//               </p>

//               <span className="text-lg font-extrabold text-gray-900 mt-1 block">
//                 ₹{item.price}
//               </span>

//               <div className="flex items-center gap-2 text-xs mt-1">
//                 <span className="line-through text-gray-500">₹{item.mrp}</span>
//                 <span className="text-green-600 font-semibold">
//                   {item.discount_percent}% Off
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Computer;




import React, { useRef, useEffect } from "react";

const Computer = () => {
  const boxRef = useRef(null);


  const product_deatils = [
    {
      id: 3507,
      Meta_Title: "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
      Meta_Description:
        "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
      Meta_Keyword: "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
      bar_code: "9677113225814",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_syKIrJn_sK3wKu4.png",
      title: "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: 11999.0,
      price: 11999.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_GxDJrvC_WqFiGOn.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "jbl-flip-essential-ipx7-waterproof-16-w-bluetooth-speaker",
      lastedit_date: "2023-07-18T20:29:17.028809",
      overview: "None",
      videos: "None",
      description:
        "Carry your party with you wherever you go with this JBL Bluetooth speaker. Packed with a number of impressive features, including 10 hours of playback time, a waterproof design and Bluetooth connectivity, this speaker ensures a seamless streaming experience.",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 206,
      sub_sub_category: null,
      brand_name: 241,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "11999.0",
      variant_id: "5842",
      variant_name:
        "JBL Flip Essential IPX7 Waterproof 16 W Bluetooth Speaker (Black)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_GxDJrvC_PqU2pBX.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3506,
      Meta_Title: "boAt Stone 350 10 W Bluetooth Speaker",
      Meta_Description: "boAt Stone 350 10 W Bluetooth Speaker",
      Meta_Keyword: "boAt Stone 350 10 W Bluetooth Speaker",
      bar_code: "7797249693317",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_QJhgbkb_baGYFXF.png",
      title: "boAt Stone 350 10 W Bluetooth Speaker",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: 3490.0,
      price: 3490.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_27_fCnB8LM_3t6x02W.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "boat-stone-350-10-w-bluetooth-speaker",
      lastedit_date: "2023-07-18T20:29:24.216777",
      overview: "",
      videos: "",
      description:
        "Its time to enjoy a seamless playback experience courtesy boAt Stone 350 10W portable wireless speaker. The speaker comes equipped with 1.96 dynamic drivers for an immersive stereo experience. It supports instant wireless connectivity with Bluetooth v5.0. The speaker pumps out nonstop audio for up to 12 hours on a single full charge. Apart from the wireless connectivity it comes equipped with the provision for AUX and TF Card connectivity as well. Its a cylindrical construct and an IPX7 rated water resistance for a carefree listening time and easy portability. Immerse into the realm of Nirvana wherever you go, with boAt Stone 350. The speaker also supports TWS feature meaning you can connect two Stone 350s and forge them into one for a bigger impact.",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 206,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "3490.0",
      variant_id: "5841",
      variant_name: "boAt Stone 350 10 W Bluetooth Speaker (Black)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_27_fCnB8LM_ARgkgGr.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3505,
      Meta_Title:
        " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
      Meta_Description:
        " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
      Meta_Keyword:
        " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
      bar_code: "1294416166392",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_m60oACz_jRBD24H.png",
      title:
        " SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker with LED Party Lights 300 W Bluetooth Home Theatre",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: "",
      price: "",
      discount_percent: 0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_CcYlM31_H1Z0o3W.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "samsung-mx-t40xl-300-w-with-bass-booster-bluetooth-party-speaker-with-led-party-lights-300-w-bluetooth-home-theatre",
      lastedit_date: "2023-07-18T20:29:35.367572",
      overview: "",
      videos: "",
      description: "N/A",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 206,
      sub_sub_category: null,
      brand_name: 220,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "",
      variant_id: "5840",
      variant_name:
        "SAMSUNG MX-T40/XL 300 W with Bass Booster Bluetooth Party Speaker (Black)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_CcYlM31_PlEZ9NZ.jpg",
      stock_sataus: "Out-stock",
    },
    {
      id: 3504,
      Meta_Title: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
      Meta_Description: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
      Meta_Keyword: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
      bar_code: "6907521658946",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_dgSIl9T_rSg8KXT.png",
      title: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: 2999.0,
      price: 2999.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_23_K2Amgak_KOLZKGg.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "jbl-go-ultra-portable-31-w-bluetooth-speaker",
      lastedit_date: "2023-07-18T20:29:08.518327",
      overview: "None",
      videos: "None",
      description:
        "You can listen to your favourite songs in high quality with the JBL Go Essential Portable Bluetooth Speaker. With up to 5 hours of playtime on a single charge, this speaker delivers an uninterrupted audio experience. As this speaker boasts an IPX7-rated waterproof design, so you can carry it wherever you want, whether in a pool or a park. In addition, thanks to its Bluetooth 4.2 connectivity, this speaker lets you conveniently stream a wide range of songs from your tablet, phone, or any other Bluetooth-enabled device.",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 206,
      sub_sub_category: null,
      brand_name: 241,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "2999.0",
      variant_id: "5839",
      variant_name: "JBL Go Ultra Portable 3.1 W Bluetooth Speaker (Black)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_23_K2Amgak_D0b6T9Q.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3503,
      Meta_Title:
        "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
      Meta_Description:
        "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
      Meta_Keyword:
        "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
      bar_code: "5752825185572",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_DOa2UJJ_exoREXC.png",
      title:
        "LG LK72B, Deep Bass, Bluetooth, USB, SD Card and FM Radio 40 W Bluetooth Home Theatre",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: 4990.0,
      price: 4990.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_78_WCL4Bfc_BXhKogk_3eFkHDK.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "lg-lk72b-deep-bass-bluetooth-usb-sd-card-and-fm-radio-40-w-bluetooth-home-theatre",
      lastedit_date: "2023-07-18T20:29:02.282808",
      overview: "<p>None</p>",
      videos: "<p>None</p>",
      description:
        "Listen to what you love with the LG LK72B speaker system and experience the goodness of deeper bass and richer vocals. These speakers feature an Advanced EQ and a Specially Designed Remote Control which will help you customise the bass of your audio. ",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 207,
      sub_sub_category: null,
      brand_name: 238,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "4990.0",
      variant_id: "5838",
      variant_name: "LG LK72B, Deep Bass, Bluetooth (Black)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_78_WCL4Bfc_BXhKogk_JUqvCHG.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3502,
      Meta_Title:
        "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
      Meta_Description:
        "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
      Meta_Keyword:
        "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
      bar_code: "5601127977258",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_z2Dp5Qm_neWRTt3.png",
      title:
        "LG OK55, Karaoke Playback, DJ Effect, DJ Pad, Party Lighting, Party Speaker 500 W Bluetooth Party Speaker\u00a0",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: 17990.0,
      price: 17990.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_81_RIPu3Y8.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "lg-ok55-karaoke-playback-dj-effect-dj-pad-party-lighting-party-speaker-500-w-bluetooth-party-speaker",
      lastedit_date: "2023-07-18T20:28:54.174597",
      overview: "<p>None</p>",
      videos: "<p>None</p>",
      description:
        "A good music speaker is a quality investment, especially if you\u2019re the kind that wants an immersive audio experience. Pump up the energy in your parties with this LG speaker. It comes loaded with features like Pro DJ, Karaoke Star, and lots more. Become the DJ of your party by looping parts of a track just by pushing a button and add various sound effects by turning the jog wheel. Karaoke Star lets you suppress the vocals of any track that you want to sing along to and also lets you change the key according to the range of the singer.",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 206,
      sub_sub_category: null,
      brand_name: 238,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "17990.0",
      variant_id: "5837",
      variant_name: "Party Speaker 500 W Bluetooth Party Speaker (Black)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_81_L7ZCPbw.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3501,
      Meta_Title:
        "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
      Meta_Description:
        "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
      Meta_Keyword:
        "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
      bar_code: "9178050390998",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_TYHkt6y_GX98KvF.png",
      title:
        "LG Xboom RP4G, 360 sound, Emotive 360 Mood Lighting, 10 Hour Playtime, DJ Effects Bluetooth Party Speaker",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: 34990.0,
      price: 34990.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_16_AaonoR2_c1V97xS.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "lg-xboom-rp4g-360-sound-emotive-360-mood-lighting-10-hour-playtime-dj-effects-bluetooth-party-speaker",
      lastedit_date: "2023-07-18T20:28:47.656298",
      overview: "None",
      videos: "None",
      description: "nan",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 206,
      sub_sub_category: null,
      brand_name: 238,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "34990.0",
      variant_id: "5836",
      variant_name: "DJ Effects Bluetooth Party Speaker (Black)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_16_AaonoR2_k259KMh.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3500,
      Meta_Title: "Noise Zest 5 W Bluetooth Speaker",
      Meta_Description: "Noise Zest 5 W Bluetooth Speaker",
      Meta_Keyword: "Noise Zest 5 W Bluetooth Speaker",
      bar_code: "3835308968601",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_Ij1yeyk_wLhDZRd.png",
      title: "Noise Zest 5 W Bluetooth Speaker",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: 2999.0,
      price: 2999.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_39_fn4jptN_9dCE92p_zdZuCXA_17oUj2w_PJuI4eB.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "noise-zest-5-w-bluetooth-speaker",
      lastedit_date: "2023-07-18T20:28:40.479423",
      overview: "",
      videos: "",
      description:
        "Are you ready for amplified entertainment? Introducing Noise Zest 5W speaker with TWS mode, multi-playing mode (auxiliary and Bluetooth), 8-hour playtime, voice assistant support and an IPX7 waterproof rating, so it\u2019s ready for whatever you are up to.",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 206,
      sub_sub_category: null,
      brand_name: 240,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "2999.0",
      variant_id: "5835",
      variant_name: "Noise Zest 5 W Bluetooth Speaker (Black)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_39_fn4jptN_9dCE92p_zdZuCXA_17oUj2w_nlIPIpU.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3499,
      Meta_Title: "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
      Meta_Description:
        "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
      Meta_Keyword:
        "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
      bar_code: "2826382152964",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_BNlgfjb_MSIAaPt.png",
      title: "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: 2499.0,
      price: 2499.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_43_4hVW82A_PpWfQ7O_MLeGgTA.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "portronics-phonic-portable-wireless-15-w-bluetooth-speaker",
      lastedit_date: "2023-07-18T20:28:33.532716",
      overview: "<p>None</p>",
      videos: "<p>None</p>",
      description:
        "Finding the right one is always a task isn\u2019t it! And this stands true even for something like a speaker which is mostly meant for entertainment purposes. The purposes could vary, since the segment has undergone drastic changes for at least the features part if not the intrinsic function of the gadget segment. People now prefer portability and powerful output over sturdy designs, and this is why it has become imperative to come out with intelligent and innovative gadgets. Portronics has come up with Phonic which is a 15W wireless bluetooth speaker with in-built mic and much more elevated features. Phonic has wide compatibility and the best part being its compact and aesthetic design which not only works efficiently but is also space efficient. You can choose this smart, sleek and durable 15W bluetooth speaker for a flawless listening experience and an enriching output in the long run. And if you are a multitasker, then Phonic will be of great help. With its in-built mic, taking calls remotely will not be a hassle anymore! Make Phonic an intrinsic part of your gadget collection, and enjoy music SIMPLY!",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 206,
      sub_sub_category: null,
      brand_name: 239,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "2499.0",
      variant_id: "5834",
      variant_name:
        "Portronics Phonic Portable Wireless 15 W Bluetooth Speaker (Green)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_43_4hVW82A_PpWfQ7O_kU62o8o.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3498,
      Meta_Title:
        "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
      Meta_Description:
        "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
      Meta_Keyword:
        "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
      bar_code: "4169947815873",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_OvUQ13e_tZfhc9a.png",
      title: "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker",
      HSN: "986526",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 200.0,
      mrp: 1499.0,
      price: 1499.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_OmzeABn_AOHrlHQ.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "realme-pocket-speaker-with-bass-radiator-3-w-bluetooth-speaker",
      lastedit_date: "2023-07-18T20:28:26.026183",
      overview: "",
      videos: "",
      description:
        "Wireless mobile phone speaker, serves multiple purposes! Take phone calls on the speaker with loud volume and clarity or have it be your remote shutter! Take that perfect selfie with a touch of a button! No more hassle with selfie-sticks. While small in size, for maximum portability, it gets very loud with quality sound, allowing you to enjoy listening to the radio or your favorite mp3 collection, at home, at the office or wherever you are. With Hands free Stereo Headset with remote Basic hands free functionality with answer/end button. On phones with MP3 capability, listen in stereo Send/End key on headset allows users to place receive and end calls without touching the phone. Simply press the button on the headset and start talking.",
      youtube_videos: null,
      store_id: 1,
      main_category: 29,
      sub_category: 206,
      sub_sub_category: null,
      brand_name: 221,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1499.0",
      variant_id: "5833",
      variant_name:
        "realme Pocket Speaker with Bass Radiator 3 W Bluetooth Speaker (Black)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_OmzeABn_Tu1TdX8.jpg",
      stock_sataus: "In-stock",
    },
  ];
  // ⭐ Auto Scroll Every 5 Seconds
  useEffect(() => {
    if (!product_deatils.length) return;

    const interval = setInterval(() => {
      const box = boxRef.current;
      if (!box) return;

      const maxScroll = box.scrollWidth - box.clientWidth;

      if (box.scrollLeft >= maxScroll - 5) {
        box.scrollLeft = 0;
      } else {
        box.scrollLeft += 250;
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [product_deatils.length]);

  const scrollLeft = () => {
    const box = boxRef.current;
    if (!box) return;
    box.scrollLeft -= 250;
  };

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
    <div className="w-full bg-white rounded-lg shadow p-3 grid grid-cols-1 lg:grid-cols-[72%_28%] gap-4">

      {/* ⭐⭐⭐ LEFT SECTION → SCROLL CARDS */}
      <div className="relative">

        {/* TOP TITLE ROW */}
        <div className="flex items-center justify-between px-2 mb-2">
          <h2 className="text-xl font-semibold text-gray-800">
            Laptop & Accessories
          </h2>

          <button className="text-blue-600 font-medium hover:underline">
            See All
          </button>
        </div>

        {/* LEFT ARROW */}
        <button
          onClick={scrollLeft}
          className="hidden lg:flex absolute left-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
        >
          ◀
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={scrollRight}
          className="hidden lg:flex absolute right-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
        >
          ▶
        </button>

        {/* CARD SCROLLER */}
        <div
          ref={boxRef}
          className="flex gap-4 overflow-x-auto scroll-smooth py-2 px-1 scrollbar-hide"
        >
          {product_deatils.map((item) => (
            <div
              key={item.id}
              className="
                min-w-[220px]
                rounded-xl
                p-4
                bg-gradient-to-br from-[#ffffff] via-[#f3f6ff] to-[#e0e7ff]
                shadow-[0_4px_15px_rgba(0,0,0,0.10)]
                hover:shadow-[0_8px_25px_rgba(0,0,0,0.18)]
                hover:-translate-y-1
                transition-all duration-300
                border border-[#d8e1ff]
              "
            >
              <img
                src={item.variant_image}
                alt={item.title}
                className="w-full h-36 object-contain rounded-lg bg-white shadow-inner"
              />

              <h3 className="text-[14px] font-bold mt-2 text-gray-900 leading-tight line-clamp-2">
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

              <span className="text-lg font-extrabold text-gray-900 mt-1 block">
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

      {/* ⭐⭐⭐ RIGHT SECTION → MAIN IMAGE */}
      <div className="w-full h-full">
        <img
          src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/computer-and-speaker_OpTRCiD.jpg"
          alt="side-banner"
          className="w-full h-full object-cover rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
};

export default Computer;
