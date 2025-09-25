<script>
  import { Router, Route } from "svelte-routing";
  import Welcome from "./routes/welcome.svelte";
  import SeekDashboard from "./routes/seek-dashboard.svelte";
  import ChooseBot from "./routes/choose-bot.svelte";
</script>

<Router>
  <Route path="/" component={Welcome} />
  <Route path="/seek-dashboard" component={SeekDashboard} />
  <Route path="/choose-bot" component={ChooseBot} />
  <Route path="*" component={Welcome} />
</Router>
