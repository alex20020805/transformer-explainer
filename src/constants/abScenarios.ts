// Source of truth for the two prepared experiment designs. Data scientists can treat each
// scenario as a compact experiment spec plus metric registry row set.
export const abScenarios: ExperimentScenario[] = [
	{
		id: 'new-pricing-model',
		name: 'New pricing model',
		businessQuestion: 'Will the new pricing model increase paid conversion and revenue quality?',
		hypothesis:
			'If visitors see clearer plan packaging and annual-value framing, more pricing-page visitors will purchase without creating low-quality revenue.',
		causalEstimand:
			'Average treatment effect of the new pricing model on successful subscription purchase among pricing-page visitors.',
		decisionPoint: 'Successful subscription purchase',
		funnelStages: ['Pricing visit', 'Plan selected', 'Checkout started', 'Payment submitted', 'Subscription purchased'],
		metrics: [
			{
				id: 'paid-conversion-rate',
				name: 'Paid conversion rate',
				role: 'primary',
				definition: 'Pricing-page visitors who complete a successful subscription purchase.',
				target: 'Directly answers whether the pricing model should ship.',
				funnelStage: 'Subscription purchased',
				format: 'percent',
				goodDirection: 'up',
				baselineValue: 0.046,
				treatmentDeltaPercent: 0
			},
			{
				id: 'plan-selection-rate',
				name: 'Plan selection rate',
				role: 'secondary',
				definition: 'Visitors who choose a plan after viewing pricing.',
				target: 'Shows whether packaging improves comprehension and intent.',
				funnelStage: 'Plan selected',
				format: 'percent',
				goodDirection: 'up',
				baselineValue: 0.161,
				treatmentDeltaPercent: 7
			},
			{
				id: 'checkout-start-rate',
				name: 'Checkout start rate',
				role: 'secondary',
				definition: 'Visitors who begin checkout after selecting a plan.',
				target: 'Separates plan interest from checkout friction.',
				funnelStage: 'Checkout started',
				format: 'percent',
				goodDirection: 'up',
				baselineValue: 0.094,
				treatmentDeltaPercent: 6
			},
			{
				id: 'revenue-per-visitor',
				name: 'Revenue per visitor',
				role: 'secondary',
				definition: 'Expected subscription revenue per pricing-page visitor.',
				target: 'Checks whether conversion lift also improves business value.',
				funnelStage: 'Subscription purchased',
				format: 'currency',
				goodDirection: 'up',
				baselineValue: 4.4,
				treatmentDeltaPercent: 9
			},
			{
				id: 'average-order-value',
				name: 'Average order value',
				role: 'secondary',
				definition: 'Average value of completed first subscription purchases.',
				target: 'Detects whether plan mix shifts toward lower or higher value plans.',
				funnelStage: 'Subscription purchased',
				format: 'currency',
				goodDirection: 'up',
				baselineValue: 96,
				treatmentDeltaPercent: 2
			},
			{
				id: 'refund-rate',
				name: 'Refund rate',
				role: 'guardrail',
				definition: 'Purchases refunded within the first 7 days.',
				target: 'Protects against overselling or confusing price expectations.',
				funnelStage: 'Post purchase',
				format: 'percent',
				goodDirection: 'down',
				baselineValue: 0.018,
				treatmentDeltaPercent: 9
			},
			{
				id: 'cancellation-rate',
				name: '7-day cancellation rate',
				role: 'guardrail',
				definition: 'New subscriptions cancelled within 7 days.',
				target: 'Checks whether purchases are low quality or poorly matched.',
				funnelStage: 'Post purchase',
				format: 'percent',
				goodDirection: 'down',
				baselineValue: 0.024,
				treatmentDeltaPercent: 5
			},
			{
				id: 'support-ticket-rate',
				name: 'Support ticket rate',
				role: 'guardrail',
				definition: 'Billing or plan-choice tickets per new purchaser.',
				target: 'Flags customer confusion introduced by the pricing change.',
				funnelStage: 'Post purchase',
				format: 'percent',
				goodDirection: 'down',
				baselineValue: 0.052,
				treatmentDeltaPercent: 4
			},
			{
				id: 'payment-failure-rate',
				name: 'Payment failure rate',
				role: 'guardrail',
				definition: 'Checkout attempts that fail payment authorization.',
				target: 'Catches billing flow regressions hidden behind conversion lift.',
				funnelStage: 'Payment submitted',
				format: 'percent',
				goodDirection: 'down',
				baselineValue: 0.033,
				treatmentDeltaPercent: -3
			}
		],
		baselineRate: 0.046,
		defaultUpliftPercent: 8,
		defaultDailyTraffic: 48000,
		defaultRuntimeDays: 1,
		mdePercent: 5,
		alpha: 0.05,
		power: 0.8
	},
	{
		id: 'social-ui-layout',
		name: 'Social media UI layout',
		businessQuestion: 'Will the new feed layout increase meaningful engagement without harming user or creator health?',
		hypothesis:
			'If the feed layout makes high-signal actions easier to discover, eligible users will engage more meaningfully without increasing negative feedback.',
		causalEstimand:
			'Average treatment effect of the new layout on meaningful engagement among eligible feed users.',
		decisionPoint: 'Meaningful engagement event',
		funnelStages: ['Feed opened', 'Post viewed', 'Action exposed', 'Meaningful action', 'Return session'],
		metrics: [
			{
				id: 'meaningful-engagement-rate',
				name: 'Meaningful engagement rate',
				role: 'primary',
				definition: 'Users with a like, comment, share, save, or follow action.',
				target: 'Directly measures whether the layout creates useful engagement.',
				funnelStage: 'Meaningful action',
				format: 'percent',
				goodDirection: 'up',
				baselineValue: 0.286,
				treatmentDeltaPercent: 0
			},
			{
				id: 'session-length',
				name: 'Session length',
				role: 'secondary',
				definition: 'Average active time in the feed session.',
				target: 'Adds context about attention and depth of use.',
				funnelStage: 'Feed opened',
				format: 'seconds',
				goodDirection: 'up',
				baselineValue: 312,
				treatmentDeltaPercent: 4
			},
			{
				id: 'feed-depth',
				name: 'Feed depth',
				role: 'secondary',
				definition: 'Average number of posts viewed per feed session.',
				target: 'Shows whether the layout changes content exploration.',
				funnelStage: 'Post viewed',
				format: 'number',
				goodDirection: 'up',
				baselineValue: 18.4,
				treatmentDeltaPercent: 5
			},
			{
				id: 'post-interaction-rate',
				name: 'Post interaction rate',
				role: 'secondary',
				definition: 'Post views that lead to like, comment, share, save, or follow.',
				target: 'Separates broader user-level engagement from per-post interaction quality.',
				funnelStage: 'Meaningful action',
				format: 'percent',
				goodDirection: 'up',
				baselineValue: 0.092,
				treatmentDeltaPercent: 7
			},
			{
				id: 'profile-visits',
				name: 'Profile visits',
				role: 'secondary',
				definition: 'Feed sessions that include a creator profile visit.',
				target: 'Checks whether layout increases creator discovery.',
				funnelStage: 'Action exposed',
				format: 'percent',
				goodDirection: 'up',
				baselineValue: 0.072,
				treatmentDeltaPercent: 4
			},
			{
				id: 'return-sessions',
				name: 'Return sessions',
				role: 'secondary',
				definition: 'Users who return for another session within 24 hours.',
				target: 'Connects immediate engagement to retention quality.',
				funnelStage: 'Return session',
				format: 'percent',
				goodDirection: 'up',
				baselineValue: 0.412,
				treatmentDeltaPercent: 2
			},
			{
				id: 'hide-report-rate',
				name: 'Hide/report rate',
				role: 'guardrail',
				definition: 'Users who hide content or report posts during the session.',
				target: 'Protects against engagement caused by low-quality or upsetting content.',
				funnelStage: 'Post viewed',
				format: 'percent',
				goodDirection: 'down',
				baselineValue: 0.031,
				treatmentDeltaPercent: 8
			},
			{
				id: 'unfollow-mute-rate',
				name: 'Unfollow/mute rate',
				role: 'guardrail',
				definition: 'Users who unfollow or mute creators after feed exposure.',
				target: 'Protects creator relationship health.',
				funnelStage: 'Post viewed',
				format: 'percent',
				goodDirection: 'down',
				baselineValue: 0.015,
				treatmentDeltaPercent: 3
			},
			{
				id: 'app-latency',
				name: 'App latency',
				role: 'guardrail',
				definition: 'P95 feed interaction latency.',
				target: 'Ensures the layout does not make the app feel slower.',
				funnelStage: 'Feed opened',
				format: 'seconds',
				goodDirection: 'down',
				baselineValue: 0.42,
				treatmentDeltaPercent: 6
			},
			{
				id: 'crash-rate',
				name: 'Crash rate',
				role: 'guardrail',
				definition: 'Sessions ending in an app crash.',
				target: 'Catches performance regressions from new UI code.',
				funnelStage: 'Feed opened',
				format: 'percent',
				goodDirection: 'down',
				baselineValue: 0.004,
				treatmentDeltaPercent: -4
			},
			{
				id: 'creator-exposure-diversity',
				name: 'Creator exposure diversity',
				role: 'guardrail',
				definition: 'Share of impressions distributed outside the top creator bucket.',
				target: 'Protects ecosystem balance and avoids narrowing exposure.',
				funnelStage: 'Post viewed',
				format: 'percent',
				goodDirection: 'up',
				baselineValue: 0.39,
				treatmentDeltaPercent: -2
			},
			{
				id: 'ad-revenue-per-session',
				name: 'Ad revenue per session',
				role: 'guardrail',
				definition: 'Average ad revenue generated per feed session.',
				target: 'Checks that engagement gains do not break monetization.',
				funnelStage: 'Return session',
				format: 'currency',
				goodDirection: 'up',
				baselineValue: 0.18,
				treatmentDeltaPercent: 1
			}
		],
		baselineRate: 0.286,
		defaultUpliftPercent: 5,
		defaultDailyTraffic: 36000,
		defaultRuntimeDays: 1,
		mdePercent: 3,
		alpha: 0.05,
		power: 0.8
	}
];
