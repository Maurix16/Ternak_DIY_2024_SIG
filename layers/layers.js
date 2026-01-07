var wms_layers = [];

        var lyr_2_0 = new ol.layer.Tile({
            'title': '2_0',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });var format_LapakGIS_Batas_Kabupaten_2024_1 = new ol.format.GeoJSON();
var features_LapakGIS_Batas_Kabupaten_2024_1 = format_LapakGIS_Batas_Kabupaten_2024_1.readFeatures(json_LapakGIS_Batas_Kabupaten_2024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIS_Batas_Kabupaten_2024_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIS_Batas_Kabupaten_2024_1.addFeatures(features_LapakGIS_Batas_Kabupaten_2024_1);var lyr_LapakGIS_Batas_Kabupaten_2024_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIS_Batas_Kabupaten_2024_1, 
                style: style_LapakGIS_Batas_Kabupaten_2024_1,
    title: 'LapakGIS_Batas_Kabupaten_2024<br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_0.png" />  0 - 119186 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_1.png" />  119186 - 238372 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_2.png" />  238372 - 357558 <br />'
        });

lyr_2_0.setVisible(true);lyr_LapakGIS_Batas_Kabupaten_2024_1.setVisible(true);
var layersList = [lyr_2_0,lyr_LapakGIS_Batas_Kabupaten_2024_1];
lyr_LapakGIS_Batas_Kabupaten_2024_1.set('fieldAliases', {'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'METADATA': 'METADATA', 'UPDATED': 'UPDATED', 'orig_ogc_fid': 'orig_ogc_fid', 'TERNAK2024_Kuda_2024': 'TERNAK2024_Kuda_2024', 'TERNAK2024_Sapi_2024': 'TERNAK2024_Sapi_2024', 'TERNAK2024_SapiPerah_2024': 'TERNAK2024_SapiPerah_2024', 'TERNAK2024_Kerbau_2024': 'TERNAK2024_Kerbau_2024', 'TERNAK2024_Kambing_2024': 'TERNAK2024_Kambing_2024', 'TERNAK2024_Domba_2024': 'TERNAK2024_Domba_2024', 'TERNAK2024_Babi_2024': 'TERNAK2024_Babi_2024', 'TERNAK2024_Jumlah_2024': 'TERNAK2024_Jumlah_2024', });
lyr_LapakGIS_Batas_Kabupaten_2024_1.set('fieldImages', {'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'METADATA': 'TextEdit', 'UPDATED': 'TextEdit', 'orig_ogc_fid': 'TextEdit', 'TERNAK2024_Kuda_2024': 'TextEdit', 'TERNAK2024_Sapi_2024': 'TextEdit', 'TERNAK2024_SapiPerah_2024': 'TextEdit', 'TERNAK2024_Kerbau_2024': 'TextEdit', 'TERNAK2024_Kambing_2024': 'TextEdit', 'TERNAK2024_Domba_2024': 'TextEdit', 'TERNAK2024_Babi_2024': 'TextEdit', 'TERNAK2024_Jumlah_2024': 'TextEdit', });
lyr_LapakGIS_Batas_Kabupaten_2024_1.set('fieldLabels', {'KDPKAB': 'no label', 'KDPPUM': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'METADATA': 'no label', 'UPDATED': 'no label', 'orig_ogc_fid': 'no label', 'TERNAK2024_Kuda_2024': 'no label', 'TERNAK2024_Sapi_2024': 'no label', 'TERNAK2024_SapiPerah_2024': 'no label', 'TERNAK2024_Kerbau_2024': 'no label', 'TERNAK2024_Kambing_2024': 'no label', 'TERNAK2024_Domba_2024': 'no label', 'TERNAK2024_Babi_2024': 'no label', 'TERNAK2024_Jumlah_2024': 'no label', });
lyr_LapakGIS_Batas_Kabupaten_2024_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});