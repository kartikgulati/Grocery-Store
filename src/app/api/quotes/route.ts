import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateReferenceNumber } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      preferredContact,
      items,
      specialInstructions,
      preferredPickupDate,
      preferredPickupTime,
    } = body;

    // Validate required fields
    if (!name || !email || !phone || !items || items.length === 0) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const referenceNumber = generateReferenceNumber();

    // Process items to get bakery item IDs
    const processedItems = await Promise.all(
      items.map(
        async (item: { itemName: string; itemSlug?: string; quantity: number }) => {
          let bakeryItemId = null;
          if (item.itemSlug && item.itemSlug !== "") {
            const bakeryItem = await prisma.bakeryItem.findUnique({
              where: { slug: item.itemSlug },
            });
            bakeryItemId = bakeryItem?.id || null;
          }
          return {
            itemName: item.itemName,
            bakeryItemId,
            quantity: item.quantity,
          };
        }
      )
    );

    // Create quote request
    const quoteRequest = await prisma.quoteRequest.create({
      data: {
        name,
        email,
        phone,
        preferredContact: preferredContact || "email",
        specialInstructions,
        preferredPickupDate: preferredPickupDate
          ? new Date(preferredPickupDate)
          : null,
        preferredPickupTime,
        referenceNumber,
        items: {
          create: processedItems,
        },
      },
      include: {
        items: true,
      },
    });

    // TODO: Send email notification (requires SMTP setup)
    // TODO: Implement optional email notification

    return NextResponse.json(
      { 
        success: true, 
        referenceNumber: quoteRequest.referenceNumber,
        message: "Quote request submitted successfully" 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating quote:", error);
    return NextResponse.json(
      { error: "Failed to create quote request" },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Note: In production, add authentication before allowing access
  try {
    const quotes = await prisma.quoteRequest.findMany({
      include: {
        items: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(quotes);
  } catch (error) {
    console.error("Error fetching quotes:", error);
    return NextResponse.json(
      { error: "Failed to fetch quotes" },
      { status: 500 }
    );
  }
}
