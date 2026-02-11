export default {
    providers: [
        {
            // WorkOS OIDC Discovery URL
            // The domain must match the 'iss' claim in the JWT.
            // Usually: https://api.workos.com/sso/oidc/client_<ID>
            domain: process.env.WORKOS_ISSUER_URL || "https://api.workos.com/sso/oidc/client_" + process.env.WORKOS_CLIENT_ID,
            applicationID: process.env.WORKOS_CLIENT_ID!,
        },
    ],
};
