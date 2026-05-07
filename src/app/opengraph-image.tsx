//Files: src/app/opengraph-image.tsx

import {
    ImageResponse,
} from "next/og";

export const runtime =
    "edge";

export const alt =
    "Swaga Rent";

export const size = {
    width: 1200,
    height: 630,
};

export const contentType =
    "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width:
                        "100%",

                    height:
                        "100%",

                    display:
                        "flex",

                    flexDirection:
                        "column",

                    alignItems:
                        "center",

                    justifyContent:
                        "center",

                    background:
                        "linear-gradient(135deg, #020617 0%, #0f172a 100%)",

                    color:
                        "white",

                    padding:
                        "80px",
                }}
            >
                <div
                    style={{
                        fontSize:
                            72,

                        fontWeight:
                            800,

                        letterSpacing:
                            -2,
                    }}
                >
                    Swaga Rent
                </div>

                <div
                    style={{
                        marginTop:
                            24,

                        fontSize:
                            34,

                        textAlign:
                            "center",

                        color:
                            "#cbd5e1",

                        maxWidth:
                            900,
                    }}
                >
                    Rental Mobil Modern,
                    Cepat, dan Terpercaya
                    di Jabodetabek
                </div>

                <div
                    style={{
                        marginTop:
                            48,

                        padding:
                            "14px 28px",

                        borderRadius:
                            9999,

                        fontSize:
                            24,

                        background:
                            "rgba(255,255,255,0.08)",
                    }}
                >
                    www.swagarent.id
                </div>
            </div>
        ),

        size,
    );
}