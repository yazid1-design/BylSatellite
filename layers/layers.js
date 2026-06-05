var wms_layers = [];


        var lyr_googlesatellite_0 = new ol.layer.Tile({
            'title': 'google satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_building_1 = new ol.format.GeoJSON();
var features_building_1 = format_building_1.readFeatures(json_building_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_1.addFeatures(features_building_1);
var lyr_building_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_1, 
                style: style_building_1,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_1.png" /> building'
            });

lyr_googlesatellite_0.setVisible(true);lyr_building_1.setVisible(true);
var layersList = [lyr_googlesatellite_0,lyr_building_1];
lyr_building_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'shop': 'shop', 'layer': 'layer', 'addr:street': 'addr:street', 'religion': 'religion', 'amenity': 'amenity', 'name': 'name', 'building:levels': 'building:levels', 'addr:subdistrict': 'addr:subdistrict', 'addr:province': 'addr:province', 'addr:postcode': 'addr:postcode', 'addr:district': 'addr:district', 'addr:country': 'addr:country', });
lyr_building_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'shop': '', 'layer': '', 'addr:street': '', 'religion': '', 'amenity': '', 'name': '', 'building:levels': '', 'addr:subdistrict': '', 'addr:province': '', 'addr:postcode': '', 'addr:district': '', 'addr:country': '', });
lyr_building_1.set('fieldLabels', {'full_id': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', 'building': 'inline label - visible with data', 'shop': 'inline label - visible with data', 'layer': 'hidden field', 'addr:street': 'inline label - visible with data', 'religion': 'hidden field', 'amenity': 'hidden field', 'name': 'inline label - visible with data', 'building:levels': 'inline label - visible with data', 'addr:subdistrict': 'inline label - visible with data', 'addr:province': 'inline label - visible with data', 'addr:postcode': 'inline label - visible with data', 'addr:district': 'inline label - visible with data', 'addr:country': 'inline label - visible with data', });
lyr_building_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});