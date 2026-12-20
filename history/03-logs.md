# Exported session, part 3: logs

**Claude:** I'll look at the logs to understand how charges are written.

```json
{"at": "2026-12-07T15:44:13.235Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "a2cf62ba", "parcelId": "L-1279", "type": "stored"}
{"at": "2026-12-01T10:00:04.640Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "6e4505f5", "parcelId": "L-1177", "type": "arrived"}
{"at": "2026-12-07T15:38:15.709Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "759eb559", "parcelId": "L-1043", "type": "arrived"}
{"at": "2026-12-08T06:16:23.984Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "52d31e1b", "parcelId": "L-1137", "type": "arrived"}
{"at": "2026-12-04T17:11:00.343Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "79823eb2", "parcelId": "L-1158", "type": "arrived"}
{"at": "2026-12-01T08:16:52.091Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "963892a7", "parcelId": "L-1127", "type": "stored"}
{"at": "2026-12-05T15:40:14.086Z", "service": "broker", "level": "info", "msg": "published", "traceId": "98b81c66", "parcelId": "L-1011", "type": "stored"}
{"at": "2026-12-08T10:18:46.633Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "a098d691", "parcelId": "L-1368", "type": "arrived"}
{"at": "2026-12-01T13:05:01.042Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "1adbce5d", "parcelId": "L-1268", "type": "stored"}
{"at": "2026-12-01T06:40:34.697Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "4387ee7b", "parcelId": "L-1285", "type": "stored"}
{"at": "2026-12-02T08:47:47.485Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "d89c36b2", "parcelId": "L-1035", "type": "arrived"}
{"at": "2026-12-04T13:47:41.999Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "d874bc79", "parcelId": "L-1373", "type": "arrived"}
{"at": "2026-12-05T07:39:40.658Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "998648e0", "parcelId": "L-1245", "type": "stored"}
{"at": "2026-12-05T10:00:30.062Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "7d575d17", "parcelId": "L-1130", "type": "stored"}
{"at": "2026-12-08T20:49:07.915Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "7912ef4a", "parcelId": "L-1237", "type": "stored"}
{"at": "2026-12-02T20:17:24.214Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "94db5f8f", "parcelId": "L-1234", "type": "arrived"}
{"at": "2026-12-05T17:08:38.839Z", "service": "broker", "level": "info", "msg": "published", "traceId": "5d7cfed1", "parcelId": "L-1382", "type": "stored"}
{"at": "2026-12-07T06:10:00.972Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "736506ec", "parcelId": "L-1248", "type": "stored"}
{"at": "2026-12-03T19:22:24.323Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "00721f84", "parcelId": "L-1372", "type": "stored"}
{"at": "2026-12-02T12:45:00.923Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "40d28406", "parcelId": "L-1203", "type": "arrived"}
{"at": "2026-12-07T08:23:59.438Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "47d7df79", "parcelId": "L-1201", "type": "arrived"}
{"at": "2026-12-05T10:15:17.446Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "f4c73f2b", "parcelId": "L-1338", "type": "arrived"}
{"at": "2026-12-07T12:46:05.050Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "c0aed9c5", "parcelId": "L-1389", "type": "stored"}
{"at": "2026-12-01T10:10:30.424Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "4c3ac6fc", "parcelId": "L-1248", "type": "stored"}
{"at": "2026-12-04T15:30:35.684Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "296259c8", "parcelId": "L-1207", "type": "arrived"}
{"at": "2026-12-08T13:28:58.340Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "31419775", "parcelId": "L-1256", "type": "arrived"}
{"at": "2026-12-06T08:20:15.377Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "dee0a843", "parcelId": "L-1089", "type": "stored"}
{"at": "2026-12-04T18:17:21.770Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "f7ba38b6", "parcelId": "L-1211", "type": "arrived"}
{"at": "2026-12-04T08:17:57.254Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "a5529b05", "parcelId": "L-1351", "type": "stored"}
{"at": "2026-12-01T10:02:27.726Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "7d652135", "parcelId": "L-1159", "type": "arrived"}
{"at": "2026-12-08T20:15:50.111Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "e5174ebd", "parcelId": "L-1200", "type": "arrived"}
{"at": "2026-12-01T06:50:08.238Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "a2e3f93a", "parcelId": "L-1282", "type": "arrived"}
{"at": "2026-12-02T15:33:37.196Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "99df209b", "parcelId": "L-1050", "type": "arrived"}
{"at": "2026-12-05T20:17:20.660Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "86ba22dd", "parcelId": "L-1275", "type": "arrived"}
{"at": "2026-12-07T15:03:01.198Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "a5acd341", "parcelId": "L-1014", "type": "arrived"}
{"at": "2026-12-04T19:59:23.232Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "b2217139", "parcelId": "L-1131", "type": "stored"}
{"at": "2026-12-07T12:00:51.299Z", "service": "broker", "level": "info", "msg": "published", "traceId": "114340ff", "parcelId": "L-1185", "type": "stored"}
{"at": "2026-12-05T12:14:29.226Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "9fa40dd6", "parcelId": "L-1102", "type": "arrived"}
{"at": "2026-12-08T19:58:42.057Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "ec032e6b", "parcelId": "L-1114", "type": "arrived"}
{"at": "2026-12-01T10:26:03.726Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "64b0bb14", "parcelId": "L-1109", "type": "stored"}
{"at": "2026-12-02T08:59:10.337Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "77b5abcb", "parcelId": "L-1375", "type": "stored"}
{"at": "2026-12-07T17:21:28.173Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "1407ab33", "parcelId": "L-1340", "type": "arrived"}
{"at": "2026-12-07T09:35:48.212Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "cdcec408", "parcelId": "L-1179", "type": "arrived"}
{"at": "2026-12-08T12:23:34.941Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "52c4641b", "parcelId": "L-1025", "type": "stored"}
{"at": "2026-12-07T13:51:40.785Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "602533dc", "parcelId": "L-1015", "type": "stored"}
{"at": "2026-12-01T14:12:47.064Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "5cebe213", "parcelId": "L-1032", "type": "stored"}
{"at": "2026-12-01T14:47:45.706Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "4c22cab7", "parcelId": "L-1315", "type": "arrived"}
{"at": "2026-12-04T09:30:45.979Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "ca304218", "parcelId": "L-1012", "type": "stored"}
{"at": "2026-12-03T21:11:00.821Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "c5d6d5e9", "parcelId": "L-1252", "type": "arrived"}
{"at": "2026-12-06T20:23:50.801Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "830ae19e", "parcelId": "L-1167", "type": "stored"}
{"at": "2026-12-03T13:26:04.665Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "5364e64d", "parcelId": "L-1385", "type": "stored"}
{"at": "2026-12-02T14:39:05.213Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "726c2c95", "parcelId": "L-1053", "type": "arrived"}
{"at": "2026-12-07T20:39:57.690Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "c272f5a7", "parcelId": "L-1068", "type": "stored"}
{"at": "2026-12-05T14:23:16.755Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "707c5f3d", "parcelId": "L-1150", "type": "arrived"}
{"at": "2026-12-04T10:18:56.929Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "538ae1c1", "parcelId": "L-1125", "type": "stored"}
{"at": "2026-12-04T13:41:51.102Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "fdaf4513", "parcelId": "L-1128", "type": "arrived"}
{"at": "2026-12-08T13:53:28.936Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "e07b59d8", "parcelId": "L-1002", "type": "arrived"}
{"at": "2026-12-01T12:38:52.597Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "ddba8547", "parcelId": "L-1061", "type": "stored"}
{"at": "2026-12-05T06:06:40.610Z", "service": "broker", "level": "info", "msg": "published", "traceId": "5985ea3f", "parcelId": "L-1308", "type": "arrived"}
{"at": "2026-12-06T10:02:13.261Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "e9f8f71f", "parcelId": "L-1188", "type": "arrived"}
{"at": "2026-12-07T17:11:39.319Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "7bc71df3", "parcelId": "L-1167", "type": "stored"}
{"at": "2026-12-07T10:40:34.093Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "456b312c", "parcelId": "L-1051", "type": "stored"}
{"at": "2026-12-05T19:03:19.763Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "6a01260f", "parcelId": "L-1341", "type": "arrived"}
{"at": "2026-12-06T12:25:46.414Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "2814c437", "parcelId": "L-1392", "type": "arrived"}
{"at": "2026-12-07T17:29:49.166Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "658f62d1", "parcelId": "L-1046", "type": "stored"}
{"at": "2026-12-03T10:22:18.165Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "eced8ded", "parcelId": "L-1377", "type": "arrived"}
{"at": "2026-12-08T12:19:08.857Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "5084c63f", "parcelId": "L-1196", "type": "stored"}
{"at": "2026-12-03T13:39:25.629Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "37d7d190", "parcelId": "L-1044", "type": "stored"}
{"at": "2026-12-03T18:22:07.153Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "314df386", "parcelId": "L-1265", "type": "arrived"}
{"at": "2026-12-06T09:24:38.466Z", "service": "broker", "level": "info", "msg": "published", "traceId": "c730a7cb", "parcelId": "L-1341", "type": "stored"}
{"at": "2026-12-04T19:24:42.376Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "7037e034", "parcelId": "L-1157", "type": "arrived"}
{"at": "2026-12-08T20:15:28.781Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "d627d2b8", "parcelId": "L-1001", "type": "stored"}
{"at": "2026-12-02T08:08:22.440Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "cd625a7f", "parcelId": "L-1204", "type": "arrived"}
{"at": "2026-12-03T08:59:46.321Z", "service": "broker", "level": "info", "msg": "published", "traceId": "1478c7b9", "parcelId": "L-1020", "type": "stored"}
{"at": "2026-12-03T06:54:04.628Z", "service": "broker", "level": "info", "msg": "published", "traceId": "d0a32611", "parcelId": "L-1334", "type": "arrived"}
{"at": "2026-12-08T15:51:58.814Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "ee3ab808", "parcelId": "L-1067", "type": "arrived"}
{"at": "2026-12-05T11:20:57.628Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "24c1276c", "parcelId": "L-1179", "type": "stored"}
{"at": "2026-12-05T13:20:23.037Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "67498314", "parcelId": "L-1106", "type": "stored"}
{"at": "2026-12-06T18:10:50.803Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "dbb8d36b", "parcelId": "L-1347", "type": "stored"}
{"at": "2026-12-02T14:34:40.877Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "cc342416", "parcelId": "L-1284", "type": "stored"}
{"at": "2026-12-06T10:23:21.782Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "3ae46155", "parcelId": "L-1192", "type": "arrived"}
{"at": "2026-12-05T15:40:55.599Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "bba86df7", "parcelId": "L-1151", "type": "arrived"}
{"at": "2026-12-03T15:39:40.442Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "0c3b1266", "parcelId": "L-1113", "type": "stored"}
{"at": "2026-12-01T06:03:00.580Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "39690919", "parcelId": "L-1116", "type": "stored"}
{"at": "2026-12-03T12:23:39.848Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "227ee409", "parcelId": "L-1301", "type": "arrived"}
{"at": "2026-12-03T20:06:04.653Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "c83b6269", "parcelId": "L-1362", "type": "stored"}
{"at": "2026-12-01T07:41:52.575Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "bbc81f54", "parcelId": "L-1135", "type": "arrived"}
{"at": "2026-12-01T07:03:34.025Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "3cd7dcef", "parcelId": "L-1084", "type": "arrived"}
{"at": "2026-12-02T06:39:35.672Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "69c60d1b", "parcelId": "L-1398", "type": "stored"}
{"at": "2026-12-03T15:04:19.640Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "c870fef2", "parcelId": "L-1313", "type": "arrived"}
{"at": "2026-12-07T20:05:47.671Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "1af3bda5", "parcelId": "L-1192", "type": "arrived"}
{"at": "2026-12-01T09:21:57.767Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "b630f005", "parcelId": "L-1329", "type": "stored"}
{"at": "2026-12-07T14:18:41.950Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "03e5f684", "parcelId": "L-1325", "type": "stored"}
{"at": "2026-12-04T11:47:58.334Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "3d3a1902", "parcelId": "L-1120", "type": "stored"}
{"at": "2026-12-01T06:27:46.239Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "ca092b18", "parcelId": "L-1241", "type": "stored"}
{"at": "2026-12-02T11:09:02.027Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "296c764d", "parcelId": "L-1318", "type": "arrived"}
{"at": "2026-12-01T06:02:08.709Z", "service": "broker", "level": "info", "msg": "published", "traceId": "0bf3d0a7", "parcelId": "L-1358", "type": "stored"}
{"at": "2026-12-02T18:06:15.210Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "08ab1715", "parcelId": "L-1102", "type": "arrived"}
{"at": "2026-12-05T21:06:08.100Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "4b61b0fd", "parcelId": "L-1384", "type": "stored"}
{"at": "2026-12-05T06:22:16.952Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "80f4edd8", "parcelId": "L-1216", "type": "stored"}
{"at": "2026-12-01T19:01:27.531Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "90ebc2c3", "parcelId": "L-1316", "type": "arrived"}
{"at": "2026-12-05T11:27:00.536Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "fa556835", "parcelId": "L-1294", "type": "arrived"}
{"at": "2026-12-08T09:31:44.815Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "97b1ac9d", "parcelId": "L-1178", "type": "stored"}
{"at": "2026-12-03T15:52:13.960Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "7f919c89", "parcelId": "L-1295", "type": "arrived"}
{"at": "2026-12-02T21:50:44.574Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "539ef49c", "parcelId": "L-1325", "type": "arrived"}
{"at": "2026-12-07T08:27:56.661Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "34c411c3", "parcelId": "L-1205", "type": "stored"}
{"at": "2026-12-03T18:56:40.239Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "a573e8ca", "parcelId": "L-1219", "type": "stored"}
{"at": "2026-12-06T10:55:53.461Z", "service": "broker", "level": "info", "msg": "published", "traceId": "bdf2e077", "parcelId": "L-1297", "type": "arrived"}
{"at": "2026-12-08T14:37:14.129Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "b25201e9", "parcelId": "L-1237", "type": "arrived"}
{"at": "2026-12-05T10:46:09.998Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "85ad81d7", "parcelId": "L-1136", "type": "arrived"}
{"at": "2026-12-06T12:16:46.104Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "1a04f280", "parcelId": "L-1120", "type": "stored"}
{"at": "2026-12-03T15:46:19.445Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "e951acba", "parcelId": "L-1077", "type": "stored"}
{"at": "2026-12-07T20:02:00.408Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "4bd4a21c", "parcelId": "L-1105", "type": "arrived"}
{"at": "2026-12-05T18:00:47.248Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "da39c4ea", "parcelId": "L-1072", "type": "arrived"}
{"at": "2026-12-02T20:27:20.266Z", "service": "broker", "level": "info", "msg": "published", "traceId": "6b699f07", "parcelId": "L-1328", "type": "stored"}
{"at": "2026-12-03T14:54:27.494Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "a78ca31e", "parcelId": "L-1365", "type": "arrived"}
{"at": "2026-12-08T09:02:16.556Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "59242043", "parcelId": "L-1199", "type": "stored"}
{"at": "2026-12-04T21:32:01.654Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "57c52302", "parcelId": "L-1277", "type": "stored"}
{"at": "2026-12-03T18:32:48.955Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "0e7e8994", "parcelId": "L-1107", "type": "stored"}
{"at": "2026-12-07T07:00:04.428Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "43e15c55", "parcelId": "L-1195", "type": "arrived"}
{"at": "2026-12-07T13:51:25.473Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "c6cfbfe5", "parcelId": "L-1155", "type": "arrived"}
{"at": "2026-12-04T10:22:42.654Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "ff02f2b1", "parcelId": "L-1240", "type": "arrived"}
{"at": "2026-12-08T17:50:54.235Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "2f96781f", "parcelId": "L-1399", "type": "arrived"}
{"at": "2026-12-05T17:15:41.309Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "7c23aa42", "parcelId": "L-1369", "type": "arrived"}
{"at": "2026-12-06T10:59:19.874Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "f14f10cb", "parcelId": "L-1337", "type": "stored"}
{"at": "2026-12-01T06:13:04.671Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "9bb308bd", "parcelId": "L-1324", "type": "arrived"}
{"at": "2026-12-03T20:22:50.156Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "c8020ffd", "parcelId": "L-1119", "type": "stored"}
{"at": "2026-12-08T12:33:05.759Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "e1f77a88", "parcelId": "L-1101", "type": "arrived"}
{"at": "2026-12-07T13:52:08.484Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "0ef6df4f", "parcelId": "L-1135", "type": "stored"}
{"at": "2026-12-08T13:31:10.552Z", "service": "broker", "level": "info", "msg": "published", "traceId": "01b0fb6a", "parcelId": "L-1073", "type": "stored"}
{"at": "2026-12-08T15:53:29.383Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "ad0ad387", "parcelId": "L-1239", "type": "arrived"}
{"at": "2026-12-06T06:01:39.046Z", "service": "broker", "level": "info", "msg": "published", "traceId": "fb518504", "parcelId": "L-1326", "type": "stored"}
{"at": "2026-12-03T07:13:45.425Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "56aeeb42", "parcelId": "L-1248", "type": "stored"}
{"at": "2026-12-08T12:18:27.350Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "8dd4c0f7", "parcelId": "L-1174", "type": "stored"}
{"at": "2026-12-06T21:25:21.515Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "1e308b51", "parcelId": "L-1149", "type": "arrived"}
{"at": "2026-12-05T10:37:40.089Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "e2b6c50c", "parcelId": "L-1162", "type": "arrived"}
{"at": "2026-12-05T09:00:02.194Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "153fb2cd", "parcelId": "L-1204", "type": "arrived"}
{"at": "2026-12-08T11:06:42.185Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "c647ebd1", "parcelId": "L-1341", "type": "arrived"}
{"at": "2026-12-03T15:35:45.264Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "6bfa1535", "parcelId": "L-1188", "type": "stored"}
{"at": "2026-12-07T07:31:36.534Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "67970ab1", "parcelId": "L-1010", "type": "arrived"}
{"at": "2026-12-07T10:30:49.422Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "78e19be6", "parcelId": "L-1007", "type": "arrived"}
{"at": "2026-12-01T19:00:00.700Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "dbc47e5e", "parcelId": "L-1320", "type": "arrived"}
{"at": "2026-12-03T21:01:17.736Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "be845f95", "parcelId": "L-1062", "type": "arrived"}
{"at": "2026-12-03T08:18:40.570Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "f6dd6015", "parcelId": "L-1187", "type": "arrived"}
{"at": "2026-12-01T06:56:41.703Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "63922438", "parcelId": "L-1005", "type": "stored"}
{"at": "2026-12-03T21:38:03.323Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "ba4ee77a", "parcelId": "L-1373", "type": "stored"}
{"at": "2026-12-03T10:51:07.371Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "6affbc9a", "parcelId": "L-1346", "type": "stored"}
{"at": "2026-12-08T14:50:48.580Z", "service": "ledger", "level": "info", "msg": "recorded", "traceId": "47a7fde0", "parcelId": "L-1398", "type": "stored"}
{"at": "2026-12-01T10:38:53.316Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "3f0121f3", "parcelId": "L-1310", "type": "stored"}
{"at": "2026-12-07T13:51:28.290Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "524f853f", "parcelId": "L-1350", "type": "stored"}
{"at": "2026-12-03T07:18:53.144Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "e9eb7933", "parcelId": "L-1216", "type": "stored"}
{"at": "2026-12-02T21:51:24.205Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "653f387f", "parcelId": "L-1273", "type": "arrived"}
{"at": "2026-12-01T18:29:34.089Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "c5acb068", "parcelId": "L-1130", "type": "arrived"}
{"at": "2026-12-05T16:30:32.603Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "3673174d", "parcelId": "L-1203", "type": "arrived"}
{"at": "2026-12-05T17:36:36.367Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "db611f75", "parcelId": "L-1092", "type": "arrived"}
{"at": "2026-12-08T17:55:06.380Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "c98f9bf5", "parcelId": "L-1022", "type": "arrived"}
{"at": "2026-12-01T17:17:33.621Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "0898a37e", "parcelId": "L-1161", "type": "stored"}
{"at": "2026-12-04T14:59:49.286Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "f24dcbf1", "parcelId": "L-1300", "type": "arrived"}
{"at": "2026-12-01T16:12:11.387Z", "service": "gateway", "level": "info", "msg": "scan accepted", "traceId": "0d0e2c33", "parcelId": "L-1130", "type": "stored"}
{"at": "2026-12-08T21:54:58.916Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "a3ccb0a4", "parcelId": "L-1361", "type": "arrived"}
{"at": "2026-12-02T14:20:36.238Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "64a36674", "parcelId": "L-1361", "type": "stored"}
{"at": "2026-12-06T13:46:14.176Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "f0f058c5", "parcelId": "L-1081", "type": "arrived"}
{"at": "2026-12-01T07:16:50.525Z", "service": "broker", "level": "info", "msg": "published", "traceId": "fc44e14b", "parcelId": "L-1283", "type": "arrived"}
{"at": "2026-12-03T16:48:00.961Z", "service": "gateway", "level": "info", "msg": "published", "traceId": "bf8b90fa", "parcelId": "L-1051", "type": "stored"}
{"at": "2026-12-02T21:20:23.263Z", "service": "ledger", "level": "info", "msg": "scan accepted", "traceId": "5ffee55e", "parcelId": "L-1388", "type": "stored"}
{"at": "2026-12-08T13:51:09.936Z", "service": "broker", "level": "info", "msg": "scan accepted", "traceId": "e99f4a92", "parcelId": "L-1086", "type": "arrived"}
{"at": "2026-12-04T08:59:39.887Z", "service": "ledger", "level": "info", "msg": "published", "traceId": "edc46fb9", "parcelId": "L-1080", "type": "arrived"}
{"at": "2026-12-02T20:21:20.842Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "5db44741", "parcelId": "L-1321", "type": "stored"}
{"at": "2026-12-01T11:45:28.566Z", "service": "gateway", "level": "info", "msg": "recorded", "traceId": "dee7b644", "parcelId": "L-1113", "type": "stored"}
{"at": "2026-12-07T13:09:01.277Z", "service": "broker", "level": "info", "msg": "recorded", "traceId": "2af4cce5", "parcelId": "L-1214", "type": "stored"}
```

**Claude:** These are scan logs. They don't show how receipts work. Let me look somewhere else.
