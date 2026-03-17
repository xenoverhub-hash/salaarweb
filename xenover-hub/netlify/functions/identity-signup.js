function getAllowedAdminEmails() {
  return (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
}

function addAdminRole(user) {
  const existingRoles = user?.app_metadata?.authorization?.roles || [];
  const roles = Array.from(new Set([...existingRoles, "admin"]));
  return {
    ...user,
    app_metadata: {
      ...(user.app_metadata || {}),
      authorization: {
        ...((user.app_metadata || {}).authorization || {}),
        roles
      }
    }
  };
}

export const handler = async (event) => {
  const body = JSON.parse(event.body || "{}");
  const user = body.user || {};
  const admins = getAllowedAdminEmails();

  if (admins.includes((user.email || "").toLowerCase())) {
    return {
      statusCode: 200,
      body: JSON.stringify(addAdminRole(user))
    };
  }

  return {
    statusCode: 200,
    body: JSON.stringify(user)
  };
};