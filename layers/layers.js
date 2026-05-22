ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([682747.560329, 9187656.528720, 699581.639365, 9198357.077872]);
var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_AksesbilitasPTN_1 = new ol.format.GeoJSON();
var features_AksesbilitasPTN_1 = format_AksesbilitasPTN_1.readFeatures(json_AksesbilitasPTN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_AksesbilitasPTN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AksesbilitasPTN_1.addFeatures(features_AksesbilitasPTN_1);
var lyr_AksesbilitasPTN_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AksesbilitasPTN_1, 
                style: style_AksesbilitasPTN_1,
                popuplayertitle: 'Aksesbilitas PTN',
                interactive: true,
    title: 'Aksesbilitas PTN<br />\
    <img src="styles/legend/AksesbilitasPTN_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/AksesbilitasPTN_1_1.png" /> 2,4km (30 menit)<br />' });
var format_PTNSURABAYA_2 = new ol.format.GeoJSON();
var features_PTNSURABAYA_2 = format_PTNSURABAYA_2.readFeatures(json_PTNSURABAYA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_PTNSURABAYA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNSURABAYA_2.addFeatures(features_PTNSURABAYA_2);
var lyr_PTNSURABAYA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNSURABAYA_2, 
                style: style_PTNSURABAYA_2,
                popuplayertitle: 'PTN SURABAYA ',
                interactive: true,
    title: 'PTN SURABAYA <br />\
    <img src="styles/legend/PTNSURABAYA_2_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNSURABAYA_2_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNSURABAYA_2_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNSURABAYA_2_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNSURABAYA_2_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNSURABAYA_2_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNSURABAYA_2_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNSURABAYA_2_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNSURABAYA_2_8.png" /> UPNV Jatim<br />' });

lyr_ESRISatellite_0.setVisible(true);lyr_AksesbilitasPTN_1.setVisible(true);lyr_PTNSURABAYA_2.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_AksesbilitasPTN_1,lyr_PTNSURABAYA_2];
lyr_AksesbilitasPTN_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNSURABAYA_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Deskripsi Univ_QS WUR': 'Deskripsi Univ_QS WUR', 'Deskripsi Univ_Didirikan': 'Deskripsi Univ_Didirikan', 'Deskripsi Univ_Fakultas': 'Deskripsi Univ_Fakultas', 'foto': 'foto', });
lyr_AksesbilitasPTN_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNSURABAYA_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Deskripsi Univ_QS WUR': 'TextEdit', 'Deskripsi Univ_Didirikan': 'Range', 'Deskripsi Univ_Fakultas': 'TextEdit', 'foto': 'ExternalResource', });
lyr_AksesbilitasPTN_1.set('fieldLabels', {'fid': 'hidden field', 'Access': 'inline label - always visible', });
lyr_PTNSURABAYA_2.set('fieldLabels', {'fid': 'no label', 'Nama': 'no label', 'Kampus': 'no label', 'Deskripsi Univ_QS WUR': 'no label', 'Deskripsi Univ_Didirikan': 'no label', 'Deskripsi Univ_Fakultas': 'no label', 'foto': 'no label', });
lyr_PTNSURABAYA_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});