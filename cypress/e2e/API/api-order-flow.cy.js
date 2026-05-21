describe("API Order Flow - DummyJSON", () => {
  it("should login and create a post with valid token", () => {
    cy.request({
      method: "POST",
      url: "https://dummyjson.com/auth/login",
      body: {
        username: "emilys",
        password: "emilyspass",
      },
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.not.be.empty
      expect(response.body.accessToken).to.exist

      const token = response.body.accessToken

      cy.request({
        method: "POST",
        url: "https://dummyjson.com/posts/add",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: {
          title: "Test Post",
          body: "Post created via API test",
          userId: 1,
        },
      }).then((postResponse) => {
        expect(postResponse.status).to.eq(201)
        expect(postResponse.body.id).to.exist
        expect(postResponse.body.title).to.eq("Test Post")
        expect(postResponse.body.userId).to.eq(1)
      })
    })
  })

  it("should return error for invalid login credentials", () => {
    cy.request({
      method: "POST",
      url: "https://dummyjson.com/auth/login",
      failOnStatusCode: false,
      body: {
        username: "wronguser",
        password: "wrongpassword",
      },
    }).then((response) => {
      expect(response.status).to.eq(400)
      expect(response.body.message).to.exist
    })
  })
})
