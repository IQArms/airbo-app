# Handoff flow verification

## Verified flow

1. Anonymous assessment writes `airbo:assessment-handoff:v1`.
2. Register form reads the handoff and sends it in the `/api/register` request.
3. Registration creates the PostgreSQL User, Profile and EnergyJourney root.
4. The registration transaction imports AssessmentResult, AssessmentSnapshot, Profile persona/index statistics and an ActivityEvent.
5. Auth.js signs the user in automatically with the Credentials provider.
6. Successful registration clears the local handoff and redirects to `/app`.

The import is transaction-scoped: if persistence fails, the client handoff is not cleared. The snapshot id is derived from the handoff completion timestamp to make repeated imports idempotent at the data boundary.
