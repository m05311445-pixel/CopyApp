import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const client = await clientPromise
    const body = await request.json()
    const links = Array.isArray(body.links)
      ? body.links
          .filter((item) =>
            item &&
            typeof item.linktext === "string" &&
            typeof item.link === "string" &&
            item.linktext.trim() &&
            item.link.trim()
          )
          .map((item) => ({
            link: item.link.trim(),
            linktext: item.linktext.trim(),
          }))
      : []

    if (typeof body.handle !== "string" || !body.handle.trim()) {
      return Response.json({ error: "Handle is required." }, { status: 400 })
    }

    if (links.length === 0) {
      return Response.json({ error: "Add at least one link." }, { status: 400 })
    }

    const db = client.db("bittree")
    const collection = db.collection("link")
    const handle = body.handle.trim()
    const pictureLink = typeof body.pictureLink === "string" ? body.pictureLink.trim() : ""
    const update = {
      $setOnInsert: { handle },
      $addToSet: { links: { $each: links } },
    }

    if (pictureLink) {
      update.$set = { pictureLink }
    }

    const result = await collection.updateOne(
      { handle },
      update,
      { upsert: true }
    )

    return Response.json({
      success: true,
      error: false,
      message: result.upsertedCount ? 'Added' : 'Updated',
      result: {
        acknowledged: result.acknowledged,
        insertedId: result.upsertedId ? result.upsertedId.toString() : null,
      },
    })
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 })
    }

    console.error('Failed to add link:', error)
    return Response.json({ error: 'Failed to add link.' }, { status: 500 })
  }
}