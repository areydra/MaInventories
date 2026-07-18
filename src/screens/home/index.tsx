import { useCallback } from 'react';
import { ScrollView, Text, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '@/components/Card';
import { ProductTile } from '@/components/ProductTile';
import { StatBlock } from '@/components/StatBlock';
import { Tag } from '@/components/Tag';
import { formatRupiah, groupThousands } from '@/constants/theme';
import styles from './styles';
import { CardHead } from './components/CardHead';
import { LowStockScreen } from './components/LowStockScreen';
import { PeriodRow } from './components/PeriodRow';
import { ProblemStockScreen } from './components/ProblemStockScreen';
import { RankRow } from './components/RankRow';
import { ReportScreen } from './components/ReportScreen';
import { useDashboard } from './hooks/useDashboard';
import { useFirebaseIoT } from './hooks/useFirebaseIoT';
import { useSubView } from './hooks/useSubView';

export default function HomeScreen() {
  const { data, startDate, setStartDate, endDate, setEndDate } = useDashboard();
  const { issues } = useFirebaseIoT();
  const { subView, openSubView, closeSubView, scrollRef, onScroll } = useSubView();

  const inv = data?.inventory;
  const sales = data?.sales;

  const handleScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    onScroll(e.nativeEvent.contentOffset.y);
  }, [onScroll]);
  const handleShowProblem = useCallback(() => openSubView('problem'), [openSubView]);
  const handleShowLowStock = useCallback(() => openSubView('lowStock'), [openSubView]);
  const handleShowProfit = useCallback(() => openSubView('profit'), [openSubView]);
  const handleShowTopSales = useCallback(() => openSubView('topSales'), [openSubView]);

  return (
    <SafeAreaView
      style={styles.root}
      edges={['top']}
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.dateLabel}>
            {new Date().toLocaleDateString('id-ID', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </Text>
          <Text style={styles.screenTitle}>Beranda</Text>
        </View>

        {/* TOTAL ASET */}
        <Card>
          <CardHead
            title="Total Aset"
            sub="Ringkasan stok gudang saat ini"
          />
          <View style={styles.statRow}>
            <View style={styles.flex1}>
              <StatBlock
                label="Total Produk"
                value={String(inv?.totalProducts ?? 0)}
                unit="jenis"
                tone="accent"
                big
              />
            </View>
            <View style={styles.flex1}>
              <StatBlock
                label="Total Stok"
                value={groupThousands(inv?.totalStock ?? 0)}
                tone={inv && inv.totalStock < 0 ? 'warn' : 'neutral'}
                big
              />
            </View>
          </View>
          <View style={styles.divider} />
          <StatBlock
            label="Nilai Stok Tercatat"
            value={formatRupiah(inv?.totalStockValue ?? 0)}
            tone={inv && inv.totalStockValue < 0 ? 'warn' : 'neutral'}
            big
          />
        </Card>

        {/* REKAP PENJUALAN */}
        <Card>
          <CardHead title="Rekap Penjualan" />
          <PeriodRow
            start={startDate}
            end={endDate}
            onStartChange={setStartDate}
            onEndChange={setEndDate}
          />
          <View style={styles.divider} />
          <View style={styles.salesGrid}>
            <View style={styles.salesCell}>
              <StatBlock
                label="Produk Terjual"
                value={String(sales?.totalSold ?? 0)}
                unit="item"
                tone="good"
              />
            </View>
            <View style={styles.salesCell}>
              <StatBlock
                label="Pendapatan"
                value={formatRupiah(sales?.revenue ?? 0)}
                tone="good"
              />
            </View>
            <View style={styles.salesCell}>
              <StatBlock
                label="Harga Modal"
                value={formatRupiah(sales?.cost ?? 0)}
                tone="neutral"
              />
            </View>
            <View style={styles.salesCell}>
              <StatBlock
                label="Keuntungan"
                value={formatRupiah(sales?.profit ?? 0)}
                tone="good"
              />
            </View>
          </View>
        </Card>

        {/* STOK BERMASALAH (IoT) */}
        {issues.length > 0 && (
          <Card>
            <CardHead
              title="Stok Bermasalah"
              sub={`${issues.length} produk berbeda`}
              onAll={handleShowProblem}
            />
            {issues.slice(0, 3).map((it, i) => (
              <View
                key={it.productId}
                style={[styles.iotRow, i > 0 && styles.iotBorder]}
              >
                <ProductTile
                  name={it.name}
                  imageUri={it.imageUri}
                  size={46}
                />
                <View style={styles.flex1}>
                  <Text style={styles.iotName}>{it.name}</Text>
                  <Text style={styles.iotMetaText}>
                    Fisik: {it.physicalStock} · Catatan: {groupThousands(it.bookStock)}
                  </Text>
                </View>
                <Tag tone="warn">Selisih {groupThousands(it.discrepancy)}</Tag>
              </View>
            ))}
          </Card>
        )}

        {/* STOK MENIPIS */}
        {(data?.lowStock.length ?? 0) > 0 && (
          <Card>
            <CardHead
              title="Stok Menipis"
              sub={`${data!.lowStock.length} produk perlu restock`}
              onAll={handleShowLowStock}
            />
            {data!.lowStock.slice(0, 3).map((it, i) => (
              <View
                key={it.id}
                style={[styles.iotRow, i > 0 && styles.iotBorder]}
              >
                <ProductTile
                  name={it.name}
                  imageUri={it.imageUri}
                  size={46}
                />
                <View style={styles.flex1}>
                  <Text style={styles.iotName}>{it.name}</Text>
                  <Text style={styles.iotMetaText}>Min. {it.stockMinimumQuantity}</Text>
                </View>
                <Tag tone="warn">Kurang {groupThousands(it.stockMinimumQuantity - it.stockQuantity)}</Tag>
              </View>
            ))}
          </Card>
        )}

        {/* TOP PROFIT */}
        <Card>
          <CardHead
            title="Keuntungan Terbesar"
            onAll={handleShowProfit}
          />
          <PeriodRow
            start={startDate}
            end={endDate}
            onStartChange={setStartDate}
            onEndChange={setEndDate}
          />
          <View style={styles.divider} />
          {(data?.topProfit ?? []).slice(0, 5).map((it, i) => (
            <RankRow
              key={it.productId}
              rank={i + 1}
              name={it.name}
              showRank={false}
              right={<Text style={styles.profitText}>{formatRupiah(it.profit)}</Text>}
            />
          ))}
          {(data?.topProfit.length ?? 0) === 0 && (
            <Text style={styles.emptyText}>Belum ada data penjualan</Text>
          )}
        </Card>

        {/* TOP SALES */}
        <Card style={styles.bottomCard}>
          <CardHead
            title="Produk Terlaris"
            onAll={handleShowTopSales}
          />
          <PeriodRow
            start={startDate}
            end={endDate}
            onStartChange={setStartDate}
            onEndChange={setEndDate}
          />
          <View style={styles.divider} />
          {(data?.topSales ?? []).slice(0, 5).map((it, i) => (
            <RankRow
              key={it.productId}
              rank={i + 1}
              name={it.name}
              showRank={false}
              right={(
                <Text style={styles.topSalesText}>
                  Terjual <Text style={styles.topSalesValue}>{it.totalQty}</Text>
                </Text>
              )}
            />
          ))}
          {(data?.topSales.length ?? 0) === 0 && (
            <Text style={styles.emptyText}>Belum ada data penjualan</Text>
          )}
        </Card>
      </ScrollView>

      {subView === 'problem' && (
        <ProblemStockScreen
          issues={issues}
          onBack={closeSubView}
        />
      )}
      {subView === 'lowStock' && (
        <LowStockScreen
          items={data?.lowStock ?? []}
          onBack={closeSubView}
        />
      )}
      {subView === 'profit' && (
        <ReportScreen
          title="Keuntungan Terbesar"
          items={data?.topProfit ?? []}
          isProfit
          onBack={closeSubView}
          startDate={startDate}
          endDate={endDate}
          onStartChange={setStartDate}
          onEndChange={setEndDate}
        />
      )}
      {subView === 'topSales' && (
        <ReportScreen
          title="Produk Terlaris"
          items={data?.topSales ?? []}
          isProfit={false}
          onBack={closeSubView}
          startDate={startDate}
          endDate={endDate}
          onStartChange={setStartDate}
          onEndChange={setEndDate}
        />
      )}
    </SafeAreaView>
  );
}
