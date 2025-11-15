// import React, { useRef, useEffect } from "react";

// const Technology = () => {
//       const boxRef = useRef(null);
    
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
    
    
//       // ⭐ Auto Scroll Every 5 Seconds (Left → Right → Loop)
//       useEffect(() => {
//         if (!product_deatils.length) return;
    
//         const interval = setInterval(() => {
//           const box = boxRef.current;
//           if (!box) return;
    
//           const maxScroll = box.scrollWidth - box.clientWidth;
    
//           // END → jump to start
//           if (box.scrollLeft >= maxScroll - 5) {
//             box.scrollLeft = 0;
//           } else {
//             box.scrollLeft += 250;
//           }
//         }, 5000);
    
//         return () => clearInterval(interval);
//       }, [product_deatils.length]);
    
//       // ⭐ Manual Scroll Buttons
//       const scrollLeft = () => {
//         const box = boxRef.current;
//         if (!box) return;
    
//         box.scrollLeft -= 250;
//       };
    
//       const scrollRight = () => {
//         const box = boxRef.current;
//         if (!box) return;
    
//         const maxScroll = box.scrollWidth - box.clientWidth;
    
//         if (box.scrollLeft >= maxScroll - 5) {
//           box.scrollLeft = 0;
//         } else {
//           box.scrollLeft += 250;
//         }
//       };
    
//       return (
//         <div className="w-full bg-white rounded-lg shadow p-3 grid grid-cols-1 lg:grid-cols-[28%_72%] gap-4">
//           {/* LEFT SECTION IMAGE */}
//           <div className="w-full h-full">
//             <img
//               src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/smart-technology.jpg"
//               alt="side-banner"
//               className="w-full h-full object-cover rounded-lg"
//             />
//           </div>

//           {/* RIGHT SECTION */}
//           <div className="relative">
//             {/* TOP TITLE ROW */}
//             <div className="flex items-center justify-between px-2 mb-2">
//               <h2 className="text-xl font-semibold text-gray-800">
//                 Smart Technology
//               </h2>

//               <button className="text-blue-600 font-medium hover:underline">
//                 See All
//               </button>
//             </div>

//             {/* LEFT ARROW */}
//             <button
//               onClick={scrollLeft}
//               className="hidden lg:flex absolute left-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//             >
//               ◀
//             </button>

//             {/* RIGHT ARROW */}
//             <button
//               onClick={scrollRight}
//               className="hidden lg:flex absolute right-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
//             >
//               ▶
//             </button>

//             {/* CARD SCROLLER */}
//             <div
//               ref={boxRef}
//               className="flex gap-4 overflow-x-auto scroll-smooth py-2 px-1 scrollbar-hide"
//             >
//               {product_deatils.map((item) => (
//                 <div
//                   key={item.id}
//                   className="
//                   min-w-[220px]
//                   bg-gradient-to-br from-white to-gray-50
//                   rounded-xl p-4
//                   shadow-[0_4px_12px_rgba(0,0,0,0.12)]
//                   hover:shadow-[0_6px_20px_rgba(0,0,0,0.18)]
//                   hover:-translate-y-1
//                   transition-all duration-300
//                   border border-gray-100
//                 "
//                 >
//                   <img
//                     src={item.variant_image}
//                     alt={item.title}
//                     className="w-full h-36 object-contain rounded-lg bg-white shadow-inner"
//                   />

//                   <h3 className="text-[14px] font-bold mt-2 text-gray-900 leading-tight line-clamp-2">
//                     {item.variant_name}
//                   </h3>

//                   <p
//                     className={`mt-2 text-[13px] font-semibold ${
//                       item.stock_sataus === "In-stock"
//                         ? "text-green-600"
//                         : "text-red-500"
//                     }`}
//                   >
//                     {item.stock_sataus}
//                   </p>

//                   <span className="text-lg font-extrabold text-black mt-1 block">
//                     ₹{item.price}
//                   </span>

//                   <div className="flex items-center gap-2 text-xs mt-1">
//                     <span className="line-through text-gray-500">
//                       ₹{item.mrp}
//                     </span>
//                     <span className="text-green-600 font-semibold">
//                       {item.discount_percent}% Off
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       );
//     };
    

// export default Technology;


// import React, { useRef, useEffect } from "react";

// const Technology = () => {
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
//           src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/smart-technology.jpg"
//           alt="side-banner"
//           className="w-full h-full object-cover rounded-lg"
//         />
//       </div>

//       {/* RIGHT SECTION */}
//       <div className="relative">
//         {/* TOP TITLE ROW */}
//         <div className="flex items-center justify-between px-2 mb-2">
//           <h2 className="text-xl font-semibold text-gray-800">
//             Smart Technology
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
//                   min-w-[220px]
//                   bg-gradient-to-br from-white to-gray-50
//                   rounded-xl p-4
//                   shadow-[0_4px_12px_rgba(0,0,0,0.12)]
//                   hover:shadow-[0_6px_20px_rgba(0,0,0,0.18)]
//                   hover:-translate-y-1
//                   transition-all duration-300
//                   border border-gray-100
//                 "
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

//               <span className="text-lg font-extrabold text-black mt-1 block">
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

// export default Technology;

import React, { useRef, useEffect } from "react";

const Technology = () => {
  const boxRef = useRef(null);

  const product_deatils = [
    {
      id: 4163,
      Meta_Title: "Boat S. Watch Wave Storm Call 3 - Metal",
      Meta_Description: "Boat S. Watch Wave Storm Call 3 - Metal",
      Meta_Keyword: "Boat S. Watch Wave Storm Call 3 - Metal",
      bar_code: "7389019071069",
      bar_code_image: null,
      title: "Boat S. Watch Wave Storm Call 3 - Metal",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 8499.0,
      price: 1399.0,
      discount_percent: 83.54,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-wave-storm-call-3-metal",
      lastedit_date: "2025-10-03T18:23:12.314904",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1399.0",
      variant_id: "8711",
      variant_name:
        "boAt Storm Call 3, TBT Navigation,Watch Face Studio,1.83''(4.6 cm)HD Display,QR Tray Smartwatch  (Black Metal Strap, Free Size)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/blackmetal1_679x.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4162,
      Meta_Title: "Boat S. Watch Ultima Ember Amoled",
      Meta_Description: "Boat S. Watch Ultima Ember Amoled",
      Meta_Keyword: "Boat S. Watch Ultima Ember Amoled",
      bar_code: "3185427027032",
      bar_code_image: null,
      title: "Boat S. Watch Ultima Ember Amoled",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 8999.0,
      price: 1799.0,
      discount_percent: 80.01,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-ultima-ember-amoled",
      lastedit_date: "2025-10-03T16:17:12.513147",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1799.0",
      variant_id: "8706",
      variant_name:
        "boAt Ultima Ember w/ 1.96''(4.97cm)AMOLED Screen,Personalized Nudges,Functional Crown Smartwatch  (Bold Black Strap, Free Size)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/Artboard_1_f99d5bc8-a89e-4363-ad8f-0585e379a67e_1400x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4161,
      Meta_Title: "Boat S. Watch Ultima regal Metal",
      Meta_Description: "Boat S. Watch Ultima regal Metal",
      Meta_Keyword: "Boat S. Watch Ultima regal Metal",
      bar_code: "5118834133537",
      bar_code_image: null,
      title: "Boat S. Watch Ultima regal Metal",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 10999.0,
      price: 2899.0,
      discount_percent: 73.64,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-ultima-regal-metal",
      lastedit_date: "2025-10-03T15:54:44.632305",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 209,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "2899.0",
      variant_id: "8705",
      variant_name:
        'boAt Ultima Regal w/ 5.1cm(2.01") AMOLED Display,Functional Crown & BT Calling Smartwatch  (Steel Black Strap, Free Size)',
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/1_e396453f-e98e-4653-95fb-247c9516c014_700x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4160,
      Meta_Title: "Boat S. Watch Ultima Prime Metal",
      Meta_Description: "Boat S. Watch Ultima Prime Metal",
      Meta_Keyword: "Boat S. Watch Ultima Prime Metal",
      bar_code: "7619357368249",
      bar_code_image: null,
      title: "Boat S. Watch Ultima Prime Metal",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 9499.0,
      price: 2299.0,
      discount_percent: 75.8,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-ultima-prime-metal",
      lastedit_date: "2025-10-03T15:42:05.099438",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "2299.0",
      variant_id: "8704",
      variant_name:
        'boAt Ultima Prime w/ 1.43"(3.68cm)AMOLED Display,Personalized Nudges,Functional Crown Smartwatch  (Steel Black Strap, Free Size)',
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/Artboard_2_8ee3bcfc-d927-4420-9e1f-d7ab4d4a4b14_700x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4159,
      Meta_Title: "Boat S. Watch Ultima Prime",
      Meta_Description: "Boat S. Watch Ultima Prime",
      Meta_Keyword: "Boat S. Watch Ultima Prime",
      bar_code: "9146142529212",
      bar_code_image: null,
      title: "Boat S. Watch Ultima Prime",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 8999.0,
      price: 1999.0,
      discount_percent: 77.79,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-ultima-prime",
      lastedit_date: "2025-10-03T13:58:50.314343",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1999.0",
      variant_id: "8699",
      variant_name:
        'boAt Ultima Prime w/ 1.43"(3.68cm)AMOLED Display,Personalized Nudges,Functional Crown Smartwatch  (Onyx Black Strap, Free Size)',
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/Artboard2_468a12b6-34c9-45bc-bfc1-91bede304335_1400x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4158,
      Meta_Title: "Boat S. Watch Wave Aura",
      Meta_Description: "Boat S. Watch Wave Aura",
      Meta_Keyword: "Boat S. Watch Wave Aura",
      bar_code: "9087730118909",
      bar_code_image: null,
      title: "Boat S. Watch Wave Aura",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 8999.0,
      price: 1999.0,
      discount_percent: 77.79,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-wave-aura",
      lastedit_date: "2025-10-02T19:28:23.725012",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1999.0",
      variant_id: "8697",
      variant_name: "Boat S. Watch Wave Aura (Royal Orange Strap, Free Size)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/1_28ba3c28-1450-489b-a6c3-ae6d3c7d4b18_1500x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4157,
      Meta_Title: "Boat S. Watch Wave Magma",
      Meta_Description: "Boat S. Watch Wave Magma",
      Meta_Keyword: "Boat S. Watch Wave Magma",
      bar_code: "8497142409150",
      bar_code_image: null,
      title: "Boat S. Watch Wave Magma",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 6999.0,
      price: 3598.0,
      discount_percent: 48.59,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-wave-magma",
      lastedit_date: "2025-10-02T19:13:40.145668",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "3598.0",
      variant_id: "8693",
      variant_name: "Boat S. Watch Wave Magma (Active Black Strap, Free Size)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/Artboard4_070497d5-41be-4fff-9d9e-3637ef11deea_600x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4156,
      Meta_Title: "Boat S. Watch Wave Ultima Black",
      Meta_Description: "Boat S. Watch Wave Ultima Black",
      Meta_Keyword: "Boat S. Watch Wave Ultima Black",
      bar_code: "2778365315906",
      bar_code_image: null,
      title: "Boat S. Watch Wave Ultima Black",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 5990.0,
      price: 1199.0,
      discount_percent: 79.98,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-wave-ultima-black",
      lastedit_date: "2025-10-02T18:53:03.191135",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1199.0",
      variant_id: "8690",
      variant_name:
        "Boat S. Watch Wave Ultima Black (Active Black Strap, Free Size)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/black_dea67673-3b33-41fc-bd54-5d8c284e27d2_600x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4153,
      Meta_Title: "Boat S. Watch Storm Infinity",
      Meta_Description: "Boat S. Watch Storm Infinity",
      Meta_Keyword: "Boat S. Watch Storm Infinity",
      bar_code: "7092707160098",
      bar_code_image: null,
      title: "Boat S. Watch Storm Infinity",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 5999.0,
      price: 1599.0,
      discount_percent: 73.35,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-storm-infinity",
      lastedit_date: "2025-10-02T14:18:12.209031",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1599.0",
      variant_id: "8667",
      variant_name:
        'boAt Storm Infinity, 15 Days Huge Battery(550 mAh), Fast Charge,1.83"(4.64cm) Display Smartwatch  (Active Black Strap, Free Size)',
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/Black_4ba64b66-43bc-4a49-be93-0ef996b2be00_1600x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4152,
      Meta_Title: "Boat S. Watch Lunar Orbit",
      Meta_Description: "Boat S. Watch Lunar Orbit",
      Meta_Keyword: "Boat S. Watch Lunar Orbit",
      bar_code: "7455486279786",
      bar_code_image: null,
      title: "Boat S. Watch Lunar Orbit",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 8499.0,
      price: 1899.0,
      discount_percent: 77.66,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-lunar-orbit",
      lastedit_date: "2025-10-02T13:28:44.096084",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1899.0",
      variant_id: "8661",
      variant_name:
        "Boat S. Watch Lunar Orbit ( Active Black Strap, Free Size)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/10_23ac1a49-76c9-410b-9938-42b497dd6154_1080x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4151,
      Meta_Title: "Boat S. Watch Lunar Vista",
      Meta_Description: "Boat S. Watch Lunar Vista",
      Meta_Keyword: "Boat S. Watch Lunar Vista",
      bar_code: "6640048322739",
      bar_code_image: null,
      title: "Boat S. Watch Lunar Vista",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 7999.0,
      price: 1299.0,
      discount_percent: 83.76,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-lunar-vista",
      lastedit_date: "2025-10-02T12:27:20.170812",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1299.0",
      variant_id: "8656",
      variant_name:
        'boAt Lunar Vista w/ 3.8 cm(1.52") HD & Always On Display,BT Calling, Functional Crown Smartwatch  (Active Black Strap, Free Size)',
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/LunarVista-FI_Black01_1500x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4150,
      Meta_Title: "Boat S. Watch Wave Storm Call 3",
      Meta_Description: "Boat S. Watch Wave Storm Call 3",
      Meta_Keyword: "Boat S. Watch Wave Storm Call 3",
      bar_code: "8723692295722",
      bar_code_image: null,
      title: "Boat S. Watch Wave Storm Call 3",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 8499.0,
      price: 999.0,
      discount_percent: 88.25,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-wave-storm-call-3",
      lastedit_date: "2025-10-01T19:24:01.575545",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "999.0",
      variant_id: "8650",
      variant_name:
        "boAt Storm call 3 w/TBT Navigation,Watch Face Studio,1.83''(4.6 cm)HD Display,QR Tray Smartwatch  (Active Black Strap, Free Size)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/Artboard1copy_1300x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4149,
      Meta_Title: "Boat S. Watch Wave Sigma 3 Metal",
      Meta_Description: "Boat S. Watch Wave Sigma 3 Metal",
      Meta_Keyword: "Boat S. Watch Wave Sigma 3 Metal",
      bar_code: "2820966963168",
      bar_code_image: null,
      title: "Boat S. Watch Wave Sigma 3 Metal",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 9499.0,
      price: 1449.0,
      discount_percent: 84.75,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-wave-sigma-3-metal",
      lastedit_date: "2025-10-02T10:41:59.554000",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1449.0",
      variant_id: "8648",
      variant_name:
        'boAt Wave Sigma 3 Turn By Turn Navigation, 2.01" Screen, Crest App, QR Code Tray Smartwatch  (Metal Black Strap, One Size)',
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/WaveSigma3_FIs_BlackMetal01_700x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4148,
      Meta_Title: "Boat S. Watch Wave Astra3 Metal",
      Meta_Description: "Boat S. Watch Wave Astra3 Metal",
      Meta_Keyword: "Boat S. Watch Wave Astra3 Metal",
      bar_code: "8010997806143",
      bar_code_image: null,
      title: "Boat S. Watch Wave Astra3 Metal",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 2999.0,
      price: 1699.0,
      discount_percent: 43.35,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-wave-astra3-metal",
      lastedit_date: "2025-10-01T18:20:49.760545",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1699.0",
      variant_id: "8647",
      variant_name:
        "boAt Wave Astra 3 Smartwatch  (Black Metal Strap, Free Size)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/WaveAstra3-FI-BlackMetal01_2b358613-a387-46b9-8297-0eac4002dfee_700x_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4147,
      Meta_Title: "Boat S. Watch Wave Astra3",
      Meta_Description: "Boat S. Watch Wave Astra3",
      Meta_Keyword: "Boat S. Watch Wave Astra3",
      bar_code: "1405060586041",
      bar_code_image: null,
      title: "Boat S. Watch Wave Astra3",
      HSN: "85176290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 2999.0,
      price: 1699.0,
      discount_percent: 43.35,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "boat-s-watch-wave-astra3",
      lastedit_date: "2025-10-01T17:30:38.942374",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 242,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1699.0",
      variant_id: "8644",
      variant_name:
        "boAt Wave Astra 3 Smartwatch  (Active Black Strap, Free Size)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/WaveAstra3-FI-Black01_3000x.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4086,
      Meta_Title: "Apple Watch SE 3",
      Meta_Description: "Apple Watch SE 3",
      Meta_Keyword: "Apple Watch SE 3",
      bar_code: "6453599907016",
      bar_code_image: null,
      title: "Apple Watch SE 3",
      HSN: "85171300",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 33900.0,
      price: 33900.0,
      discount_percent: 0.0,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "apple-watch-se-3",
      lastedit_date: "2025-09-20T16:05:52.007296",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 260,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "33900.0",
      variant_id: "8439",
      variant_name:
        "Apple Watch SE 3(2025) GPS + Cellular 44mm Aluminium Case Starlight Sport Band - M/L  (Starlight Strap, Medium/Large)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/124.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4076,
      Meta_Title: "Noise Pulse 2 Pro Elite",
      Meta_Description: "Noise Pulse 2 Pro Elite",
      Meta_Keyword: "Noise Pulse 2 Pro Elite",
      bar_code: "9271576815126",
      bar_code_image: null,
      title: "Noise Pulse 2 Pro Elite",
      HSN: "85171290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 6999.0,
      price: 3499.0,
      discount_percent: 50.01,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "noise-pulse-2-pro-elite",
      lastedit_date: "2025-09-16T19:48:40.131213",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 240,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "yes",
      add_to_cart_status: "No",
      actual_price: "3499.0",
      variant_id: "8395",
      variant_name: "ColorFit Pulse 2 Pro Elite (Elite Black, Strap , Regular)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/BLACK_1_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4075,
      Meta_Title: "Noise Pulse 2 Pro",
      Meta_Description: "Noise Pulse 2 Pro",
      Meta_Keyword: "Noise Pulse 2 Pro",
      bar_code: "8691299024895",
      bar_code_image: null,
      title: "Noise Pulse 2 Pro",
      HSN: "85171290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 5999.0,
      price: 2499.0,
      discount_percent: 58.34,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "noise-pulse-2-pro",
      lastedit_date: "2025-09-16T19:49:01.574591",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 240,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "2499.0",
      variant_id: "8388",
      variant_name: "ColorFit Pulse 2 Pro (Jet Black, Strap, Regular)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/Icon2-4_684d64c4-8581-49ad-815f-237337837b67_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4074,
      Meta_Title: "Noise Pulse 3 Max",
      Meta_Description: "Noise Pulse 3 Max",
      Meta_Keyword: "Noise Pulse 3 Max",
      bar_code: "7399918850832",
      bar_code_image: null,
      title: "Noise Pulse 3 Max",
      HSN: "85171290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 6999.0,
      price: 1499.0,
      discount_percent: 78.58,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "noise-pulse-3-max",
      lastedit_date: "2025-09-16T19:49:26.289033",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 240,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1499.0",
      variant_id: "8384",
      variant_name: "ColorFit Pulse 3 Max (Jet Black Strap, Regular)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/JET_BLACK_4_1.webp",
      stock_sataus: "In-stock",
    },
    {
      id: 4070,
      Meta_Title: "Noise Pulse 3",
      Meta_Description: "Noise Pulse 3",
      Meta_Keyword: "Noise Pulse 3",
      bar_code: "2339317990567",
      bar_code_image: null,
      title: "Noise Pulse 3",
      HSN: "85171290",
      sgst: 9.0,
      cgst: 9.0,
      igst: 18.0,
      quantity: 1.0,
      mrp: 6999.0,
      price: 1399.0,
      discount_percent: 80.01,
      image: null,
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: false,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: false,
      admin_permission: "Approved",
      slug: "noise-pulse-3",
      lastedit_date: "2025-09-16T19:49:54.362609",
      overview: null,
      videos: null,
      description: "",
      youtube_videos: null,
      store_id: 1,
      main_category: 26,
      sub_category: 197,
      sub_sub_category: null,
      brand_name: 240,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "1399.0",
      variant_id: "8374",
      variant_name:
        "Noise Pulse 3 1.96'' Display, BT Calling, 100 Sports Modes, 150+ Watchfaces Smartwatch  (Jade Green Strap, Regular)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/Jade_Green_1.webp",
      stock_sataus: "In-stock",
    },
  ];

  // Auto Scroll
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
    <div className="w-full bg-white rounded-lg shadow p-3 grid grid-cols-1 lg:grid-cols-[28%_72%] gap-4">
      {/* LEFT IMAGE */}
      <div className="w-full h-full">
        <img
          src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/smart-technology.jpg"
          alt="side-banner"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      {/* RIGHT SECTION */}
      <div className="relative">
        <div className="flex items-center justify-between px-2 mb-2">
          <h2 className="text-xl font-semibold text-gray-800">
            Smart Technology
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

        {/* CARD LIST */}
        <div
          ref={boxRef}
          className="flex gap-4 overflow-x-auto scroll-smooth py-2 px-1 scrollbar-hide"
        >
          {product_deatils.map((item) => (
            <div
              key={item.id}
              className="
                min-w-[230px] bg-gradient-to-br 
                from-[#fff9e6] via-[#ffeab5] to-[#ffd773]

                rounded-xl p-4 relative
                shadow-[0_2px_10px_rgba(0,0,0,0.10)]
                hover:shadow-[0_10px_25px_rgba(0,0,0,0.20)]
                hover:-translate-y-2 transition-all duration-300
                border border-gray-200
              "
            >
              {/* TOP RIGHT ICONS */}
              <div className="absolute right-3 top-3 flex items-center gap-2">
                <button className="p-1 bg-white shadow rounded-full hover:bg-gray-100">
                  ❤️
                </button>
                <button className="p-1 bg-white shadow rounded-full hover:bg-gray-100">
                  ⋮
                </button>
              </div>

              {/* PRODUCT IMAGE */}
              <img
                src={item.variant_image}
                alt={item.title}
                className="w-full h-36 object-contain rounded-lg bg-white shadow-inner"
              />

              {/* TITLE */}
              <h3
                className="
                  text-[14px] font-bold mt-2 text-gray-900 leading-tight line-clamp-2
                  hover:text-blue-600 transition-all duration-200
                "
              >
                {item.variant_name}
              </h3>

              {/* STOCK */}
              <p
                className={`mt-2 text-[13px] font-semibold ${
                  item.stock_sataus === "In-stock"
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {item.stock_sataus}
              </p>

              {/* PRICE */}
              <span className="text-lg font-extrabold text-black mt-1 block">
                ₹{item.price}
              </span>

              {/* DISCOUNT */}
              <div className="flex items-center gap-2 text-xs mt-1">
                <span className="line-through text-gray-500">₹{item.mrp}</span>
                <span className="text-green-600 font-semibold">
                  {item.discount_percent}% Off
                </span>
              </div>

              {/* ADD TO CART BUTTON */}
              <button
                className="
                  mt-4 w-full bg-blue-600 text-white py-2
                  rounded-lg font-medium
                  hover:bg-blue-700 transition-all
                "
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Technology;
